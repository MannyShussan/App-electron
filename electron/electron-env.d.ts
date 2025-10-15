declare global {
  interface Window {
    electron?: {
    };
  }

  interface ImportMeta {
    env: {
      DEV?: boolean;
      PROD?: boolean;
      NODE_ENV: 'development' | 'production';
    };
  }

  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production';
      ELECTRON_IS_DEV?: string;
    }
  }
}

export { };