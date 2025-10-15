// import { app, BrowserWindow } from "electron";
// import { join, dirname } from "node:path";
// import { fileURLToPath } from "node:url";

// const __dirname = dirname(fileURLToPath(import.meta.url));
// const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;

// function createWindow(): void {
//   const mainWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     minWidth: 700,
//     webPreferences: {
//       nodeIntegration: false,
//       contextIsolation: true,
//       preload: join(__dirname, "preload.js"),
//       sandbox: false,
//     },
//   });

//   if (isDev) {
//     mainWindow.loadURL("http://localhost:5173");
//     mainWindow.webContents.openDevTools();
//   } else {
//     mainWindow.loadFile(join(__dirname, "../dist/index.html"));
//   }
// }

// app.whenReady().then(() => {
//   createWindow();

//   app.on("activate", () => {
//     if (BrowserWindow.getAllWindows().length === 0) {
//       createWindow();
//     }
//   });
// });

// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") {
//     app.quit();
//   }
// });

import { app, BrowserWindow, ipcMain } from "electron";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import fs from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;

const getConfigPath = (): string => {
  if (isDev) {
    const appPath = app.getAppPath();

    return join(appPath, "app-config.json");
  }

  try {
    const exeDir = dirname(app.getPath("exe"));
    
    return join(exeDir, "app-config.json");
  } catch {
    const appPath = app.getAppPath();

    return join(appPath, "app-config.json");
  }
};

const createDefaultConfig = () => ({
  theme: "dark",
  language: "pt-BR",
  autoSave: true,
  maxHistory: 50,
  editor: {
    fontSize: 14,
    lineNumbers: true,
  },
});

const loadConfig = () => {
  try {
    const configPath = getConfigPath();

    if (fs.existsSync(configPath)) {
      const fileContent = fs.readFileSync(configPath, "utf8");
      return JSON.parse(fileContent);
    }

    return createDefaultConfig();
  } catch (error) {
    console.error("Erro ao carregar config:", error);
    return createDefaultConfig();
  }
};

const saveConfig = (newConfig: any): boolean => {
  try {
    const configPath = getConfigPath();
    const configDir = dirname(configPath);

    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }

    fs.writeFileSync(configPath, JSON.stringify(newConfig, null, 2));
    return true;
  } catch (error) {
    console.error("Erro ao salvar config:", error);
    return false;
  }
};

ipcMain.handle("config:get", () => loadConfig());
ipcMain.handle("config:set", (_, newConfig: any) => saveConfig(newConfig));
ipcMain.handle("config:reset", () => {
  const defaultConfig = createDefaultConfig();
  return saveConfig(defaultConfig);
});

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: join(__dirname, "preload.js"),
      sandbox: false,
    },
  });

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
