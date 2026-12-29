/// <reference types="vite/client" />
import type { CodeKataApi } from '../electron/preload';

declare global {
  interface Window {
    codekata: CodeKataApi;
  }

  namespace JSX {
    interface IntrinsicElements {
      webview: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          preload?: string;
          partition?: string;
          allowpopups?: boolean;
        },
        HTMLElement
      >;
    }
  }
}

export interface ElectronWebviewElement extends HTMLElement {
  src: string;
  loadURL: (url: string) => Promise<void>;
  reload: () => void;
  goBack: () => void;
  goForward: () => void;
  getURL: () => string;
  executeJavaScript: <T = unknown>(code: string, userGesture?: boolean) => Promise<T>;
  addEventListener: (
    type: string,
    listener: (event: Event & { channel?: string; args?: unknown[]; url?: string }) => void
  ) => void;
  removeEventListener: (
    type: string,
    listener: (event: Event & { channel?: string; args?: unknown[]; url?: string }) => void
  ) => void;
}
