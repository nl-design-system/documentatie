import clsx from 'clsx';
import { type AnchorHTMLAttributes } from 'react';

export interface SideNavigationLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  current?: boolean;
}

export const SideNavigationLink = ({ current, ...props }: SideNavigationLinkProps) => {
  const className = clsx(
    'denhaag-side-navigation__link',
    current && 'denhaag-side-navigation__link--current',
    props.className,
  );

  if (!props.href) {
    return (
      <span className={className} lang={props.lang}>
        {props.children}
      </span>
    );
  }

  return <a aria-current={current || props['aria-current'] ? 'page' : undefined} className={className} {...props} />;
};

export default SideNavigationLink;
