import type { SVGProps } from 'react';
import { cn } from '@/lib/cn';

/** A tunnel opening with a point of light. Placeholder mark: swap this file for a real logo. */
export function LogoMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('size-6', className)}
      {...props}
    >
      <path
        d="M4.5 20V11.5a7.5 7.5 0 0 1 15 0V20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M2.5 20h19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="14.5" r="2.25" className="fill-brand" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-semibold tracking-tight', className)}>
      <LogoMark />
      <span>Open Tunnel</span>
    </span>
  );
}
