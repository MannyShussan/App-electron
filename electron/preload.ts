// import { contextBridge, clipboard } from 'electron';

// contextBridge.exposeInMainWorld('electronAPI', {
//   copyToClipboard: (text: string) => {
//     clipboard.writeText(text);
//     return true;
//   },
  
//   pasteFromClipboard: () => {
//     return clipboard.readText();
//   }
// });

import { contextBridge, clipboard, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  copyToClipboard: (text: string) => {
    clipboard.writeText(text);
    return true;
  },
  
  pasteFromClipboard: () => {
    return clipboard.readText();
  },

  config: {
    get: () => ipcRenderer.invoke('config:get'),
    set: (newConfig: any) => ipcRenderer.invoke('config:set', newConfig),
    reset: () => ipcRenderer.invoke('config:reset'),
  }
});