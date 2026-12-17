import { Lock, Package, RefreshCw, Server, Timer, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Card, Section } from '@/components/section';
import { site } from '@/lib/site';

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Lock,
    title: 'HTTPS everywhere',
    body: 'Caddy on the gateway gets real certificates automatically. Your laptop connects out over HTTPS too.',
  },
  {
    icon: Zap,
    title: 'WebSockets and hot reload',
    body: 'Upgrade requests pass straight through, so Vite and Next.js hot reload keep working for everyone viewing.',
  },
  {
    icon: RefreshCw,
    title: 'Reconnects by itself',
    body: `Wi-Fi drops? The client reconnects with backoff, and the gateway holds your name for ${site.limits.nameHoldSeconds} seconds.`,
  },
  {
    icon: Timer,
    title: 'Expiring anonymous links',
    body: `On open gateways, tokenless links last ${site.limits.anonymousMinutes} minutes and visitors see a warning page first.`,
  },
  {
    icon: Server,
    title: 'Self-host your gateway',
    body: 'Your domain, your server, your rules. A small VPS and about 20 minutes, with a step-by-step guide.',
  },
  {
    icon: Package,
    title: 'Zero runtime dependencies',
    body: `Built on Node.js built-ins only. Requires Node.js ${site.nodeVersion} or newer. Install it with npm or run it with npx.`,
  },
];

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Everything a dev share needs, nothing it doesn't"
      description="One small npm package with two commands: open-tunnel on your laptop, open-tunnel-server on your gateway."
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {features.map((feature, index) => (
          <li key={feature.title}>
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <Card className="h-full">
                <feature.icon className="size-5 text-brand" aria-hidden="true" />
                <h3 className="mt-5 font-semibold">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-fd-muted-foreground">{feature.body}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
