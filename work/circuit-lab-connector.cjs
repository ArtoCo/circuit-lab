'use strict';

const http = require('node:http');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { randomBytes, timingSafeEqual } = require('node:crypto');
const { existsSync } = require('node:fs');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const run = promisify(execFile);
const address = '127.0.0.1';
const port = 43721;
const origin = new URL(process.env.CIRCUIT_LAB_ORIGIN || 'https://artoco-portfolio.vercel.app').origin;
const localOrigin = 'http://' + address + ':' + port;
const maxSourceBytes = 64 * 1024;
const targetsFile = process.env.CIRCUIT_LAB_TARGETS || path.join(__dirname, 'sketch-targets.json');
const pairingCode = randomBytes(18).toString('base64url');
const authHeader = Buffer.from('Bearer ' + pairingCode);

function cliPath() {
  const locations = [
    process.env.CIRCUIT_LAB_ARDUINO_CLI,
    path.join(__dirname, process.platform === 'win32' ? 'arduino-cli.exe' : 'arduino-cli'),
    process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Arduino IDE/resources/app/lib/backend/resources/arduino-cli.exe'),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs/Arduino IDE/resources/app/lib/backend/resources/arduino-cli.exe'),
    '/Applications/Arduino IDE.app/Contents/Resources/app/lib/backend/resources/arduino-cli'
  ];
  return locations.find(file => file && existsSync(file)) || 'arduino-cli';
}

function fail(status, message, diagnostics = '') {
  return Object.assign(new Error(message), { status, diagnostics });
}

async function usbPorts(arduino) {
  const result = JSON.parse((await arduino(['board', 'list', '--discovery-timeout', '1s', '--format', 'json'])).stdout);
  return (result.detected_ports || []).flatMap(({ port: found, matching_boards: boards = [] }) => {
    if (!found?.address || !found.protocol || !/^[a-z0-9+_-]+$/i.test(found.protocol)) return [];
    return [{
      address: found.address,
      protocol: found.protocol,
      label: found.label || found.address,
      boards: boards.map(board => ({ name: board.name, fqbn: board.fqbn }))
    }];
  });
}

function response(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

function connectorWindow(res) {
  const nonce = randomBytes(18).toString('base64');
  res.writeHead(200, {
    'Content-Type':'text/html; charset=utf-8',
    'Cache-Control':'no-store',
    'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'"
  });
  res.end(`<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Circuit Lab Connector</title>
<style>
  html{color-scheme:dark;background:#07182c;color:#d9eafb;font:15px/1.55 system-ui,sans-serif}
  body{margin:24px}h1{font-size:21px;margin:0 0 8px}p{margin:0 0 10px}
  #state{color:#ffbd91}
</style>
<h1>Circuit Lab Connector</h1>
<p id="state" role="status">Ready to pair</p>
<p>Keep this window open and return to Circuit Lab.</p>
<script nonce="${nonce}">
const site=${JSON.stringify(origin)};
const openerWindow=window.opener;
const state=document.getElementById('state');
function send(body){openerWindow?.postMessage(body,site);}
window.addEventListener('message',async event=>{
  if(event.origin!==site||event.source!==openerWindow||event.data?.type!=='circuit-lab-command')return;
  const {id,action,code,body}=event.data;
  if(!['status','ports','compile','upload'].includes(action)||typeof id!=='string'||typeof code!=='string')return;
  state.textContent=action==='upload'?'Uploading to USB board…':action==='compile'?'Compiling sketch…':'Connecting…';
  try{
    const result=await fetch('/v1/'+action,{
      method:body?'POST':'GET',
      headers:{Authorization:'Bearer '+code,...(body?{'Content-Type':'application/json'}:{})},
      ...(body?{body:JSON.stringify(body)}:{})
    });
    send({type:'circuit-lab-result',id,ok:result.ok,result:await result.json()});
    state.textContent=result.ok?'Connected':'Check the output in Circuit Lab';
  }catch{
    send({type:'circuit-lab-result',id,ok:false,result:{error:'The connector stopped responding.'}});
    state.textContent='Connector unavailable';
  }
});
if(openerWindow)send({type:'circuit-lab-ready'});
else state.textContent='Choose Connect from the Circuit Lab code editor';
</script></html>`);
}

async function readJSON(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > maxSourceBytes * 6 + 2048) throw fail(413, 'The sketch request is too large.');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw fail(400, 'The sketch request is invalid.'); }
}

async function readProgram(output, target) {
  const filename = 'Sketch.ino.' + target.extension;
  if (target.extension !== 'bin') return fs.readFile(path.join(output, filename));
  const files = await fs.readdir(output);
  const merged = files.find(name => name.endsWith('.merged.bin'));
  if (merged) return fs.readFile(path.join(output, merged));
  // Arduino-ESP32 2.x exports separate classic ESP32 flash images.
  const sections = await Promise.all([
    ['Sketch.ino.bootloader.bin', 0x1000], ['Sketch.ino.partitions.bin', 0x8000], [filename, 0x10000]
  ].map(async ([name, offset]) => ({ bytes: await fs.readFile(path.join(output, name)), offset })));
  const length = Math.max(...sections.map(section => section.offset + section.bytes.length));
  if (length > 4 * 1024 * 1024) throw fail(422, 'The compiled image exceeds the simulator’s 4 MB ESP32 flash.');
  const image = Buffer.alloc(length, 0xff);
  for (const section of sections) section.bytes.copy(image, section.offset);
  return image;
}

function portMatches(target, device) {
  if (target.programmer) return device.protocol === 'serial';
  const fqbn = target.fqbn.split(':').slice(0, 3).join(':');
  if (!device.boards.length) return device.protocol === 'serial' || target.extension === 'uf2';
  return device.boards.some(board => board.fqbn?.split(':').slice(0, 3).join(':') === fqbn);
}

async function buildSketch(arduino, scratchDirectory, target, board, source, destination, options) {
  const tempRoot = await fs.realpath(scratchDirectory);
  const folder = await fs.mkdtemp(path.join(tempRoot, 'circuit-lab-sketch-'));
  const sketch = path.join(folder, 'Sketch'), output = path.join(folder, 'build');
  let fqbn = target.fqbn;
  if (board === 'nano' && options.oldBootloader === true) fqbn = 'arduino:avr:nano:cpu=atmega328old';
  if (board === 'attiny85' && options.clockMHz === 8) fqbn = 'ATTinyCore:avr:attinyx5:chip=85,clock=8internal';
  try {
    await fs.mkdir(sketch);
    await fs.writeFile(path.join(sketch, 'Sketch.ino'), source, 'utf8');
    const compile = await arduino(['compile', '--fqbn', fqbn, '--warnings', 'default', '--output-dir', output, sketch], folder);
    const diagnostics = [compile.stdout, compile.stderr].filter(Boolean).join('\n').replaceAll(folder + path.sep, '').trim();
    if (destination) {
      const upload = await arduino([
        'upload', '--fqbn', fqbn, '--port', destination.address, '--protocol', destination.protocol,
        ...(target.programmer ? ['--programmer', target.programmer] : []),
        '--verify', '--input-dir', output, sketch
      ], folder);
      return { diagnostics: [diagnostics, upload.stdout, upload.stderr].filter(Boolean).join('\n').slice(-16000) };
    }
    const program = await readProgram(output, target);
    if (!program.length || program.length > 4 * 1024 * 1024) throw fail(422, 'The compiler did not produce a supported firmware image.');
    return { firmware: program.toString('base64'), extension: target.extension, diagnostics: diagnostics.slice(-16000) };
  } finally {
    await fs.rm(folder, { recursive: true, force: true });
  }
}

function createArduinoService({
  targets, executable = cliPath(), configFile = path.join(os.homedir(), '.arduinoIDE', 'arduino-cli.yaml'),
  scratchDirectory = os.tmpdir(), environment = process.env, desktop = false
}) {
  let busy = false;
  async function arduino(args, cwd = scratchDirectory) {
    try {
      return await run(executable, [...(configFile && existsSync(configFile) ? ['--config-file', configFile] : []), ...args], {
        cwd, env: environment, timeout: 170000, maxBuffer: 768 * 1024, windowsHide: true
      });
    } catch (error) {
      if (error.code === 'ENOENT') throw fail(503, desktop
        ? 'Circuit Lab could not start its bundled Arduino compiler.'
        : 'Arduino CLI was not found. Install Arduino IDE 2 or put Arduino CLI on your PATH and restart the connector.');
      const log = [error.stdout, error.stderr].filter(Boolean).join('\n').replaceAll(cwd + path.sep, '').slice(-16000);
      throw fail(422, error.killed ? 'Arduino CLI timed out.' : 'Arduino CLI reported an error.', log);
    }
  }
  async function request(action, payload) {
    if (action === 'status') {
      const { stdout } = await arduino(['version']);
      return { version: 1, cli: stdout.trim() };
    }
    if (action === 'ports') return { ports: await usbPorts(arduino) };
    if (action !== 'compile' && action !== 'upload') throw fail(404, 'This Arduino action does not exist.');
    if (busy) throw fail(409, 'A compile or USB upload is already running.');
    busy = true;
    try {
      const { board, source } = payload || {};
      if (typeof board !== 'string' || !Object.hasOwn(targets, board)) throw fail(400, 'Choose a supported controller.');
      if (typeof source !== 'string' || !source.trim() || Buffer.byteLength(source) > maxSourceBytes) throw fail(400, 'Enter an Arduino sketch of up to 64 KB.');
      const target = targets[board];
      let destination;
      if (action === 'upload') {
        destination = (await usbPorts(arduino)).find(device => device.address === payload.port && device.protocol === payload.protocol);
        if (!destination) throw fail(400, 'Choose a connected USB port and refresh the port list if the board has moved.');
        if (!portMatches(target, destination)) throw fail(400, 'The selected port reports a different board. Select the matching board or programmer.');
      }
      return await buildSketch(arduino, scratchDirectory, target, board, source, destination, payload);
    } finally {
      busy = false;
    }
  }
  return { request };
}

async function main() {
  const targets = JSON.parse(await fs.readFile(targetsFile, 'utf8'));
  const service = createArduinoService({ targets });
  const server = http.createServer(async (req, res) => {
    const requestOrigin = req.headers.origin;
    if (req.headers.host !== address + ':' + port) {
      response(res, 403, { error: 'Use the local Circuit Lab Connector address.' });
      return;
    }
    if (req.method === 'GET' && req.url === '/bridge') {
      connectorWindow(res);
      return;
    }
    const fromWindow = requestOrigin === localOrigin || !requestOrigin && req.headers['sec-fetch-site'] === 'same-origin';
    if (requestOrigin !== origin && !fromWindow) {
      response(res, 403, { error: 'This connector accepts requests from the paired Circuit Lab site.' });
      return;
    }
    if (requestOrigin === origin) res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        'Access-Control-Max-Age': '600'
      });
      res.end();
      return;
    }
    const auth = Buffer.from(req.headers.authorization || '');
    if (auth.length !== authHeader.length || !timingSafeEqual(auth, authHeader)) {
      response(res, 401, { error: 'Enter the pairing code displayed in the Circuit Lab Connector window.' });
      return;
    }
    try {
      if (req.method === 'GET' && ['/v1/status', '/v1/ports'].includes(req.url)) {
        response(res, 200, await service.request(req.url.slice(4)));
      } else if (req.method === 'POST' && ['/v1/compile', '/v1/upload'].includes(req.url)) {
        response(res, 200, await service.request(req.url.slice(4), await readJSON(req)));
      } else {
        response(res, 404, { error: 'This connector action does not exist.' });
      }
    } catch (error) {
      response(res, error.status || 500, {
        error: error.status ? error.message : 'The connector could not finish this operation.',
        diagnostics: error.diagnostics || (error.status ? '' : String(error.message))
      });
    }
  });
  server.requestTimeout = 200000;
  server.on('error', error => { console.error('Cannot start the connector. ' + error.message); process.exitCode = 1; });
  server.listen(port, address, () => {
    console.log('Circuit Lab Connector');
    console.log('Pairing code ' + pairingCode);
    console.log('Open the Circuit Lab code editor, enter this code, and choose Connect.');
    console.log('Keep this window open while you compile or upload. Press Ctrl+C to stop.');
  });
}

module.exports = { createArduinoService };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
