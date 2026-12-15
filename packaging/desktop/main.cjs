const { app, BrowserWindow, dialog, protocol, session, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

const scheme = 'neuro';
const start = 'neuro://atlas/index.html';
const web = path.join(__dirname, 'web');
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
};

app.enableSandbox();
app.setName('Neuroanatomy');
if (process.platform === 'win32') {
  app.setAppUserModelId('io.github.kaansavukduran.neuroanatomy');
  const portable = path.join(path.dirname(process.execPath), 'NeuroanatomyData');
  try {
    fs.mkdirSync(portable, { recursive: true });
    fs.accessSync(portable, fs.constants.W_OK);
    app.setPath('userData', portable);
    app.setPath('sessionData', portable);
  } catch {
    dialog.showErrorBox('Neuroanatomy', 'ZIP dosyasını yazılabilir bir klasöre çıkarın ve yeniden açın.');
    app.exit(1);
  }
}

protocol.registerSchemesAsPrivileged([{
  scheme, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true }
}]);

async function serve(request) {
  try {
    const url = new URL(request.url);
    if (url.host !== 'atlas' || request.method !== 'GET') return new Response(null, { status: 403 });
    const file = path.resolve(web, '.' + decodeURIComponent(url.pathname || '/index.html'));
    if (!file.startsWith(web + path.sep)) return new Response(null, { status: 403 });
    const buffer = await fs.promises.readFile(file);
    const contentType = mime[path.extname(file).toLowerCase()] || 'application/octet-stream';
    return new Response(buffer, { headers: { 'Content-Type': contentType, 'X-Content-Type-Options': 'nosniff' } });
  } catch {
    return new Response(null, { status: 404 });
  }
}

function launchLink(target) {
  if (URL.canParse(target) && new URL(target).protocol === 'https:') {
    shell.openExternal(target).catch(() => dialog.showErrorBox('Neuroanatomy', 'Bağlantı tarayıcıda açılamadı.'));
  }
}

function openLicense(parent, target) {
  const child = new BrowserWindow({
    parent, title: 'Lisans', width: 780, height: 760,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false }
  });
  child.setMenu(null);
  child.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  child.webContents.on('will-navigate', event => event.preventDefault());
  child.loadURL(target);
}

async function startApp() {
  protocol.handle(scheme, serve);
  session.defaultSession.setPermissionRequestHandler((_content, _permission, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*']},
    (_details, callback) => callback({cancel: true}));
  const win = new BrowserWindow({
    title: 'Neuroanatomy', width: 1420, height: 920, minWidth: 360, minHeight: 440,
    backgroundColor: '#14151a', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false }
  });
  win.setMenu(null);
  win.webContents.on('before-input-event', (event, key) => {
    if (key.type !== 'keyDown' || !key.control || key.alt) return;
    const value = key.key;
    if (!['+', '=', '-', '0'].includes(value)) return;
    event.preventDefault();
    const delta = value === '-' ? -1 : 1;
    const next = value === '0' ? 0 : win.webContents.getZoomLevel() + delta;
    win.webContents.setZoomLevel(Math.max(-2, Math.min(next, 6)));
  });
  const openReference = target => {
    if (target.startsWith('neuro://atlas/licenses/')) openLicense(win, target);
    else launchLink(target);
  };
  win.webContents.on('will-navigate', (event, target) => {
    if (target.split('#')[0] !== start) {
      event.preventDefault();
      openReference(target);
    }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    openReference(url);
    return { action: 'deny' };
  });
  await win.loadURL(start);
}

app.whenReady().then(startApp).catch((error) => {
  dialog.showErrorBox('Neuroanatomy', 'Uygulama açılamadı. ' + error.message);
  app.quit();
});
app.on('window-all-closed', () => app.quit());
