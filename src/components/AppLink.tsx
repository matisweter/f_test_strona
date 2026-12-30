import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { navigate } from '@/lib/navigation';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
