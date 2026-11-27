const { app, BrowserWindow, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

function createWindow() {
  const gameFile = path.join(__dirname, 'game', 'index.html');
  const logFile = path.join(app.getPath('userData'), 'startup-log.txt');
  const log = (message) => {
    try { fs.appendFileSync(logFile, `[${new Date().toISOString()}] ${message}\n`); } catch (_) {}
  };

  log(`App started. gameFile=${gameFile}`);
  log(`Game file exists=${fs.existsSync(gameFile)}`);

  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#050508',
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.on('did-fail-load', (_event, code, description, url) => {
    log(`LOAD FAILED code=${code} description=${description} url=${url}`);
    dialog.showErrorBox('JJK Domain Battles - Load Error', `${description}\n\n${url}\n\nLog: ${logFile}`);
  });
  win.webContents.on('render-process-gone', (_event, details) => log(`RENDERER GONE ${JSON.stringify(details)}`));
  win.webContents.on('console-message', (_event, details) => log(`CONSOLE ${details.level}: ${details.message}`));
  win.once('ready-to-show', () => win.show());
  win.loadFile(gameFile).catch((error) => {
    log(`loadFile rejected: ${error.stack || error}`);
    dialog.showErrorBox('JJK Domain Battles - Startup Error', `${error.message}\n\nLog: ${logFile}`);
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
