// import { app, BrowserWindow } from "electron"
// import path from "path"
// import { fileURLToPath } from "url"

// // Required for __dirname in ES modules
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)

// // Keep a global reference of the window object to avoid garbage collection
// let mainWindow

// function createWindow() {
//   // Create the browser window
//   mainWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     autoHideMenuBar: true,
//     webPreferences: {
//       nodeIntegration: false,
//       contextIsolation: true,
//       preload: path.join(__dirname, "preload.cjs"),
//     },
//     icon: path.join(__dirname, "../assets/icon.ico"),
//   })

//   // Determine if we're in development or production
//   const isDev = process.env.NODE_ENV === "development"

//   // Load the appropriate URL
//   if (isDev) {
//     // In development, load from the dev server
//     mainWindow.loadURL("http://localhost:5173")
//     // Open DevTools
//     mainWindow.webContents.openDevTools()
//     console.log("Running in development mode")
//   } else {
//     // In production, load from the built files
//     mainWindow.loadFile(path.join(__dirname, "../dist/index.html"))
//     console.log("Running in production mode")
//   }

//   // Log when the window is ready to show
//   mainWindow.once("ready-to-show", () => {
//     console.log("Window is ready to show")
//   })

//   // Emitted when the window is closed
//   mainWindow.on("closed", () => {
//     mainWindow = null
//   })
// }

// // This method will be called when Electron has finished initialization
// app.whenReady().then(() => {
//   console.log("Electron app is ready")
//   createWindow()

//   app.on("activate", () => {
//     // On macOS it's common to re-create a window when the dock icon is clicked
//     if (BrowserWindow.getAllWindows().length === 0) createWindow()
//   })
// })

// // Quit when all windows are closed, except on macOS
// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") app.quit()
// })

// // Log any unhandled exceptions
// process.on("uncaughtException", (error) => {
//   console.error("Uncaught exception:", error)
// })
const { app, BrowserWindow } = require("electron");
const path = require("path");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      nodeIntegration: false,
      contextIsolation: true,
    },
    icon: path.join(__dirname, "../assets/icon.ico"),
  });

  const isDev = process.env.NODE_ENV === "development";

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, "/dist/index.html"));
  }

  mainWindow.once("ready-to-show", () => {
    console.log("Window ready");
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
