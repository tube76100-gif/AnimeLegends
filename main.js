const { app, BrowserWindow, globalShortcut, Menu } = require('electron');
const path = require('path');

// Smooth GPU & audio rendering on macOS (Apple Silicon & Intel Retina)
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    useContentSize: true,
    minWidth: 960,
    minHeight: 540,
    show: false,
    backgroundColor: '#090518',
    title: 'Anime Legends: Multiverse',
    icon: path.join(__dirname, 'build', 'icon.png'),
    fullscreenable: true,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.show();
  });

  mainWindow.webContents.on('render-process-gone', (_e, details) => {
    console.error('[AnimeLegends] Renderer process gone:', details.reason, details.exitCode);
  });

  mainWindow.loadFile(path.join(__dirname, 'www', 'index.html'));

  const template = [
    {
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    },
    {
      label: 'Вид',
      submenu: [
        { role: 'togglefullscreen', label: 'На весь экран' },
        { role: 'reload', label: 'Перезагрузить' },
        { role: 'forceReload', label: 'Жёсткая перезагрузка' },
        { type: 'separator' },
        { role: 'toggleDevTools', label: 'DevTools' }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
