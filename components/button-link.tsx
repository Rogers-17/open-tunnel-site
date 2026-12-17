import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-medium transition-colors';

const variants = {
  primary: 'bg-fd-foreground text-fd-background hover:bg-fd-foreground/85',
  secondary: 'border border-fd-border bg-fd-background text-fd-foreground hover:bg-fd-accent',
} as const;

/** Link styled as a button. External links open in a new tab safely. */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const classes = cn(base, variants[variant], className);

  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
