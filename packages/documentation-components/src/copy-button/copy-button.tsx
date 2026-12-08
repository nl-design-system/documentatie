import { type ButtonHTMLAttributes } from 'react';
import { Button } from '../button/button.tsx';
import { IconCopy } from '../functional-icon/index.tsx';
import { Icon } from '../icon/icon.tsx';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  content: string;
}

export function CopyButton({ children, content }: Props) {
  return (
    <ma-copy-button>
      <template>{content}</template>
      <Button
        type="button"
        purpose="secondary"
        iconEnd={
          <Icon>
            <IconCopy />
          </Icon>
        }
      >
        {children}
      </Button>
    </ma-copy-button>
  );
}
