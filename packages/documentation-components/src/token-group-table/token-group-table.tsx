import {
  addTokenSubTypeExtensions,
  resolveConfigRefs,
  upgradeLegacyTokens,
} from '@nl-design-system-community/design-tokens-schema';
import {
  type PropsWithChildren,
  type DetailedHTMLProps as ReactDetailedHTMLProps,
  type HTMLAttributes as ReactHTMLAttributes,
} from 'react';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- JSX augmentation requires a namespace
  namespace JSX {
    interface IntrinsicElements {
      'clippy-token-group-table': ReactDetailedHTMLProps<ReactHTMLAttributes<HTMLElement>, HTMLElement> & {
        path?: string;
        theme?: string;
      };
    }
  }
}

export interface TokenGroupTableProps {
  path: string;
  tokens: Record<string, unknown>;
}

export const TokenGroupTable = ({ children, path, tokens }: PropsWithChildren<TokenGroupTableProps>) => {
  // clippy components need DTCG 2025 tokens: color strings upgraded to {colorSpace, components} objects, refs resolved via the `resolved-as` extension, and path-based subtypes (needed for dimension samples)
  const extendedTokens = addTokenSubTypeExtensions(resolveConfigRefs(upgradeLegacyTokens(structuredClone(tokens))));

  return (
    <clippy-token-group-table
      actions-label="Acties"
      copy-label="Kopieër"
      example-label="Voorbeeld"
      name-label="Naam"
      path={path}
      theme={JSON.stringify(extendedTokens)}
      value-label="Waarde"
    >
      {/* Fallback for when JavaScript is disabled */}
      {children}
    </clippy-token-group-table>
  );
};
