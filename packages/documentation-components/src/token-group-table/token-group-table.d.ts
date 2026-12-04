import { type DetailedHTMLProps as ReactDetailedHTMLProps, type HTMLAttributes as ReactHTMLAttributes } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'clippy-token-group-table': ReactDetailedHTMLProps<ReactHTMLAttributes<HTMLElement>, HTMLElement> & {
        path?: string;
        theme?: string;
      };
    }
  }
}
