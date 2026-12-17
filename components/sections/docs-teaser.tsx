import { ArrowUpRight, Rocket, Server, ShieldCheck, SquareTerminal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { docsLinks } from '@/lib/site';

const cards: { icon: LucideIcon; title: string; body: string; href: string }[] = [
  {
    icon: Rocket,
    title: 'Quick start',
    body: 'Share a port in a minute, on the public gateway or on your own machine.',
    href: docsLinks.quickStart,
  },
  {
    icon: SquareTerminal,
    title: 'CLI reference',
    body: 'Every option for open-tunnel, with defaults and environment variables.',
    href: docsLinks.cli,
  },
  {
    icon: Server,
    title: 'Self-hosting',
    body: 'Run open-tunnel-server on a VPS with Caddy, DNS and systemd.',
    href: docsLinks.selfHosting,
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    body: 'What a public link exposes, and how to share safely.',
    href: docsLinks.security,
  },
];

export function DocsTeaser() {
  return (
    <Section
      id="docs"
      eyebrow="Documentation"
      title="Read the docs, then share in a minute"
      description="Short pages with commands you can copy. PowerShell and bash where they differ."
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {cards.map((card, index) => (
          <li key={card.href}>
            <Reveal delay={index * 0.06} className="h-full">
              <Link
                href={card.href}
                className="group flex h-full flex-col rounded-xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-brand/40 hover:bg-fd-accent"
              >
                <div className="flex items-center justify-between">
                  <card.icon className="size-5 text-brand" aria-hidden="true" />
                  <ArrowUpRight
                    className="size-4 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{card.body}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
