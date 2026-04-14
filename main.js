const { app, BrowserWindow, ipcMain } = require('electron');
const { spawn } = require('child_process');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 400,
    webPreferences: {
      preload: __dirname + '/preload.js'
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.handle('get-system-info', () => {
  return new Promise((resolve, reject) => {
    const exePath = path.join(__dirname, 'cpp', 'systeminfo.exe');
    const child = spawn(exePath);

    let data = '';
    let error = '';

    child.stdout.on('data', (chunk) => {
      data += chunk.toString();
    });

    child.stderr.on('data', (chunk) => {
      error += chunk.toString();
    });

    child.on('error', (err) => {
      reject(new Error(`Failed to start ${exePath}: ${err.message}`));
    });

    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(error || `systeminfo.exe exited with code ${code}`));
        return;
      }

      resolve(data);
    });
  });
});
