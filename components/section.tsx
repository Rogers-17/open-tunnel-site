import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './reveal';

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-6 lg:px-8', className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'font-mono text-[13px] tracking-[0.08em] text-fd-muted-foreground uppercase',
        className,
      )}
    >
      {children}
    </p>
  );
}

/** A landing page section: eyebrow, title, optional description, then content. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn('scroll-mt-20 py-20 lg:py-32', className)}>
      <Container>
        <Reveal className="mb-12 max-w-3xl lg:mb-16">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={headingId}
            className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.02em] text-balance lg:text-[40px]"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-lg leading-relaxed text-pretty text-fd-muted-foreground">{description}</p>
          ) : null}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-xl border border-fd-border bg-fd-card p-6 lg:p-8', className)}>{children}</div>
  );
}
