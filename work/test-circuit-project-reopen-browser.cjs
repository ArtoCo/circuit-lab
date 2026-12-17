'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('playwright');

const storageKey = 'ac.circuit-lab.project.v1';
const assetRoot = path.resolve(process.argv[2] || 'outputs/portfolio');
const labScript = '/labs/circuit/circuit-lab.js';
const mime = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.wasm': 'application/wasm'
};

// Build the same 101-part audit fixture while exercising the real save and restore handlers.
const instrumentation = `
globalThis.circuitProjectTest = {
  capture: snapshot,
  buildAuditCircuit() {
    setPower(false);
    project = 'custom';
    labTitle = 'Audit 101-part circuit';
    while (parts.length < 101) {
      const index = parts.length;
      parts.push({id:'AUDIT_'+index,type:'resistor',x:index*22,y:280,r:0,value:1000});
    }
    save();
    return snapshot();
  }
};
`;

async function staticSite() {
  const script = await fs.readFile(path.join(assetRoot, 'labs/circuit/circuit-lab.js'), 'utf8');
  const end = /\}\)\(\);\s*$/;
  assert.match(script, end, 'Workbench test instrumentation requires the application closure');
  const instrumented = script.replace(end, instrumentation + '\n})();');
  const server = http.createServer(async (request, response) => {
    try {
      let route = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (route.endsWith('/')) route += 'index.html';
      const file = path.resolve(assetRoot, '.' + route);
      const relative = path.relative(assetRoot, file);
      if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Invalid asset path');
      const content = route === labScript ? instrumented : await fs.readFile(file);
      response.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
      response.end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { server, url: `http://127.0.0.1:${server.address().port}/labs/circuit/` };
}

async function open(profile, url, seed) {
  const context = await chromium.launchPersistentContext(profile, { headless: true, viewport: { width: 1500, height: 950 } });
  try {
    const local = new URL(url).origin;
    await context.route('**/*', route => new URL(route.request().url()).origin === local ? route.continue() : route.abort());
    if (seed) await context.addInitScript(({ key, saved }) => localStorage.setItem(key, JSON.stringify(saved)), { key: storageKey, saved: seed });
    const page = context.pages()[0];
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => Boolean(window.circuitProjectTest));
    return { context, page };
  } catch (error) {
    await context.close();
    throw error;
  }
}

function compareScene(actual, expected) {
  assert.equal(actual.parts.length, expected.parts.length, 'part count after reopening');
  assert.equal(actual.projectTitle, expected.projectTitle);
  assert.deepEqual(actual.parts.map(part => [part.id, part.type, part.value]),
    expected.parts.map(part => [part.id, part.type, part.value]));
  assert.deepEqual(actual.boards, expected.boards);
  assert.deepEqual(actual.wires, expected.wires);
}

async function importJSON(page, scene) {
  await page.locator('#cw-exports').click();
  await page.locator('#cw-load-file').setInputFiles({
    name: 'legacy-circuit.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ format: 'ac-circuit-lab-design', version: 2, ...scene }))
  });
  await page.waitForFunction(title => window.circuitProjectTest.capture().projectTitle === title, scene.projectTitle, { timeout: 7000 });
  compareScene(await page.evaluate(() => window.circuitProjectTest.capture()), scene);
}

async function main() {
  const site = await staticSite();
  const temp = await fs.realpath(os.tmpdir());
  const root = await fs.mkdtemp(path.join(temp, 'circuit-lab-reopen-'));
  let failures = 0;
  let auditScene;
  let legacyScene;
  async function test(name, run) {
    try { await run(); console.log('PASS ' + name); }
    catch (error) { failures++; console.error('FAIL ' + name + ' — ' + error.message); }
  }
  try {
    await test('101 parts save, close, and reopen in the same profile', async () => {
      const profile = path.join(root, 'audit');
      const first = await open(profile, site.url);
      try {
        legacyScene = await first.page.evaluate(() => window.circuitProjectTest.capture());
        auditScene = await first.page.evaluate(() => window.circuitProjectTest.buildAuditCircuit());
        await first.page.waitForFunction(key => JSON.parse(localStorage.getItem(key))?.state?.privateContent?.parts.length === 101 &&
          document.querySelector('#cw-storage-status')?.textContent === 'Saved on this device', storageKey, { timeout: 7000 });
      } finally {
        await first.context.close();
      }
      console.log('Saved 101 parts and closed the browser');
      const reopened = await open(profile, site.url);
      try {
        const restored = await reopened.page.evaluate(() => window.circuitProjectTest.capture());
        compareScene(restored, auditScene);
        await reopened.page.waitForFunction(() => /101 PARTS/.test(document.querySelector('#cw-object-count')?.textContent || ''));
      } finally {
        await reopened.context.close();
      }
    });

    await test('existing version-1 autosave opens', async () => {
      assert.ok(legacyScene);
      const scene = { ...legacyScene, projectTitle: 'Existing saved circuit' };
      const seed = { version: 1, state: { modelContent: { project: scene.project, view: 'build', activeTool: 'select' }, privateContent: scene } };
      const existing = await open(path.join(root, 'legacy-save'), site.url, seed);
      try { compareScene(await existing.page.evaluate(() => window.circuitProjectTest.capture()), scene); }
      finally { await existing.context.close(); }
    });

    await test('existing version-2 project JSON imports', async () => {
      assert.ok(legacyScene);
      const existing = await open(path.join(root, 'legacy-import'), site.url);
      try { await importJSON(existing.page, { ...legacyScene, projectTitle: 'Existing JSON circuit' }); }
      finally { await existing.context.close(); }
    });

    await test('101-part version-2 project JSON imports', async () => {
      assert.ok(auditScene);
      const imported = await open(path.join(root, 'audit-import'), site.url);
      try { await importJSON(imported.page, { ...auditScene, projectTitle: 'Imported 101-part circuit' }); }
      finally { await imported.context.close(); }
    });
  } finally {
    await new Promise(resolve => site.server.close(resolve));
    if (path.dirname(root) === temp && path.basename(root).startsWith('circuit-lab-reopen-')) {
      await fs.rm(root, { recursive: true, force: true });
    }
  }
  if (failures) process.exitCode = 1;
}

main().catch(error => { console.error(error.stack); process.exitCode = 1; });
