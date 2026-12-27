const { app, BrowserWindow, shell } = require('electron');
function createWindow() {
  const win = new BrowserWindow({ width: 1280, height: 860, title: 'Essentia Profissional', autoHideMenuBar: true, backgroundColor: '#13233F' });
  win.loadURL('https://psi.essentiabusiness.com/painel');
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
