// interface ElectronAPI {
//   copyToClipboard: (text: string) => boolean;
//   pasteFromClipboard: () => string;
// }

// declare global {
//   interface Window {
//     electronAPI: ElectronAPI;
//   }
// }

// export {};


interface AppConfig {
  theme: string;
  language: string;
  autoSave: boolean;
  maxHistory: number;
  editor: {
    fontSize: number;
    lineNumbers: boolean;
  };
}

interface ElectronAPI {
  copyToClipboard: (text: string) => boolean;
  pasteFromClipboard: () => string;
  config: {
    get: () => Promise<AppConfig>;
    set: (config: AppConfig) => Promise<boolean>;
    reset: () => Promise<boolean>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};