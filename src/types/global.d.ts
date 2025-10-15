// types/global.d.ts
declare global {
  interface Window {
    RwaghApp?: {
      getClientType: () => number;
    };
  }
}

export {};