const { app, BrowserWindow } = require('electron')
const path = require('path')


function createWindow() {
const win = new BrowserWindow({
width: 950,
height: 750,
webPreferences: {
nodeIntegration: true,
contextIsolation: false
}
})
win.loadFile('homepage.html')
}


app.whenReady().then(createWindow)