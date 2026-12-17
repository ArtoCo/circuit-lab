'use strict';

const { app, BrowserWindow, Menu, dialog, ipcMain, protocol, session, shell } = require('electron');
const fs = require('node:fs/promises');
const { mkdirSync } = require('node:fs');
const path = require('node:path');
const { createArduinoService } = require('./arduino-service.cjs');

const scheme = 'circuitlab';
const origin = scheme + '://app';
const entry = origin + '/labs/circuit/';
const online = 'https://artoco-portfolio.vercel.app/labs/circuit/';
const contentRoot = path.join(__dirname, 'site');
const toolRoot = app.isPackaged ? path.join(process.resourcesPath, 'arduino') : path.join(__dirname, '.build', 'arduino');
const headless = app.commandLine.hasSwitch('circuit-lab-headless');
const profile = app.commandLine.getSwitchValue('user-data-dir');
const types = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.wasm':'application/wasm',
  '.ttf':'font/ttf','.png':'image/png','.woff2':'font/woff2','.zip':'application/zip',
  '.hex':'text/plain; charset=utf-8','.c':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8',
  '.md':'text/plain; charset=utf-8'
};
const policy = [
  "default-src 'none'", "script-src 'self' 'wasm-unsafe-eval'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", "font-src 'self'", "connect-src 'self'", "worker-src 'self' blob:",
  "object-src 'none'", "base-uri 'none'", "form-action 'none'"
].join('; ');

app.commandLine.appendSwitch('disable-background-networking');
if (profile) {
  const directory=path.resolve(profile);
  mkdirSync(directory,{recursive:true});
  app.setPath('userData',directory);
}
protocol.registerSchemesAsPrivileged([{ scheme, privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

function startupError(error) {
  if(headless)console.error(error.stack||error.message);
  else dialog.showErrorBox('Circuit Lab setup',error.message);
  app.exit(1);
}

async function readAsset(request) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== scheme+':' || url.host !== 'app') return new Response(null, { status: 404 });
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\\') || pathname.includes('\0')) return new Response(null, { status: 400 });
    if (pathname === '/') pathname = '/labs/circuit/';
    if (pathname.endsWith('/')) pathname += 'index.html';
    const filename = path.resolve(contentRoot, '.' + pathname);
    const relative = path.relative(contentRoot, filename);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return new Response(null, { status: 404 });
    const extension = path.extname(filename).toLowerCase();
    const headers = { 'Content-Type': types[extension] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' };
    if (extension === '.html') headers['Content-Security-Policy'] = policy;
    return new Response(await fs.readFile(filename), { headers });
  } catch (error) {
    return new Response(null, { status: error.code === 'ENOENT' ? 404 : 400 });
  }
}

async function configureArduino() {
  const dataPath = path.join(toolRoot, 'data');
  const root = path.join(app.getPath('userData'), 'Arduino');
  const scratchDirectory = path.join(root, 'sketch-builds');
  const settings = {
    directories: { data: dataPath, downloads: path.join(root, 'downloads'), user: path.join(root, 'Sketchbook') },
    build_cache: { path: path.join(root, 'cache') },
    board_manager: { additional_urls: [] },
    cloud_api: { skip_board_detection_calls: true },
    metrics: { enabled: false },
    updater: { enable_notification: false }
  };
  await fs.mkdir(scratchDirectory, { recursive: true });
  await fs.mkdir(settings.directories.user, { recursive: true });
  const configFile = path.join(root, 'arduino-cli.yaml');
  await fs.writeFile(configFile, JSON.stringify(settings, null, 2));
  const targets = JSON.parse(await fs.readFile(path.join(contentRoot, 'labs/circuit/firmware/sketch-targets.json'), 'utf8'));
  // Use the included board packages even when Arduino IDE has its own configuration.
  const environment = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^ARDUINO_/i.test(name)));
  return createArduinoService({
    targets, configFile, scratchDirectory, environment, desktop: true,
    executable: path.join(toolRoot, 'bin', process.platform === 'win32' ? 'arduino-cli.exe' : 'arduino-cli')
  });
}

function isLocal(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === scheme+':' && parsed.host === 'app';
  } catch { return false; }
}

function protectWindow(window) {
  window.webContents.on('will-navigate', (event, url) => {
    if (isLocal(url)) return;
    event.preventDefault();
    if (/^https:\/\//i.test(url)) void shell.openExternal(url);
  });
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (isLocal(url)) {
      return { action: 'allow', overrideBrowserWindowOptions: {
        width: 960, height: 720, show: !headless,
        webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, preload: undefined }
      } };
    }
    if (/^https:\/\//i.test(url)) void shell.openExternal(url);
    return { action: 'deny' };
  });
  window.webContents.on('did-create-window', child => protectWindow(child));
}

let mainWindow;
function workbench() {
  const window = new BrowserWindow({
    title: 'Circuit Lab', width: 1440, height: 980, minWidth: 440, minHeight: 590,
    backgroundColor: '#081525', show: false,
    icon: path.join(contentRoot, 'labs/circuit/desktop-icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: !headless
    }
  });
  protectWindow(window);
  window.once('ready-to-show', () => { if (!headless) window.show(); });
  window.on('closed', () => { if (mainWindow === window) mainWindow = null; });
  window.loadURL(entry).catch(startupError);
  return window;
}

function showGuide() {
  const guide = new BrowserWindow({
    title: 'Circuit Lab Offline Guide', width: 760, height: 770, backgroundColor: '#081525',
    show: !headless, parent: mainWindow,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });
  protectWindow(guide);
  void guide.loadURL(origin + '/desktop/');
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });
  app.whenReady().then(async () => {
    protocol.handle(scheme, readAsset);
    session.defaultSession.setPermissionRequestHandler((_page, _permission, callback) => callback(false));
    session.defaultSession.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
      (_details, callback) => callback({ cancel: true }));
    const arduino = await configureArduino();
    ipcMain.handle('circuit-lab:arduino', async (event, action, payload) => {
      const frame = event.senderFrame;
      if (!mainWindow || event.sender.id !== mainWindow.webContents.id || frame?.parent !== null || !isLocal(frame.url)) {
        return { ok: false, error: 'Open the desktop workbench to use the local compiler.' };
      }
      try { return { ok: true, result: await arduino.request(action, payload) }; }
      catch (error) { return { ok: false, error: error.message, diagnostics: error.diagnostics || '' }; }
    });
    const file = [
      { label: 'Open online Circuit Lab', click: () => void shell.openExternal(online) },
      { type: 'separator' }, { role: 'quit' }
    ];
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'Circuit Lab', submenu: file }, { role: 'editMenu' },
      { label: 'View', submenu: [{ role: 'reload' }, { role: 'resetZoom' }, { role: 'togglefullscreen' }] },
      { label: 'Help', submenu: [{ label: 'Offline guide', click: showGuide }] }
    ]));
    session.defaultSession.on('will-download', (_event, item) => {
      const name = path.basename(item.getFilename());
      item.setSaveDialogOptions({ defaultPath: path.join(app.getPath('downloads'), name) });
    });
    mainWindow = workbench();
  }).catch(startupError);
  app.on('window-all-closed', () => app.quit());
}
