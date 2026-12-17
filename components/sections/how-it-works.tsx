import { Globe, Laptop, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Card, Section } from '@/components/section';

const steps = [
  {
    title: 'Run one command',
    body: 'Point open-tunnel at the port your dev server uses: Vite, Next.js, Express, anything that speaks HTTP.',
  },
  {
    title: 'Get an HTTPS link',
    body: 'The gateway gives your laptop a subdomain such as myapp.tunnel.yourdomain.com, with a real certificate.',
  },
  {
    title: 'Share it',
    body: 'Anyone with the link can open your app, hot reload included. Press Ctrl+C and the link stops working.',
  },
];

const nodes: { icon: LucideIcon; label: string; detail: string }[] = [
  { icon: Laptop, label: 'Your laptop', detail: 'localhost:3000' },
  { icon: Server, label: 'Gateway', detail: 'your server, HTTPS' },
  { icon: Globe, label: 'Anyone with the link', detail: 'phone, client, webhook' },
];

function FlowDiagram() {
  return (
    <div
      role="img"
      aria-label="Diagram: your laptop connects out to the gateway, and the gateway serves anyone with the link."
      className="mb-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-0"
    >
      {nodes.map((node, index) => (
        <div key={node.label} className="flex flex-col items-center sm:flex-1 sm:flex-row">
          <div className="flex w-full items-center gap-3 rounded-xl border border-fd-border bg-fd-card px-4 py-3 sm:w-auto sm:flex-1">
            <node.icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-medium">{node.label}</p>
              <p className="truncate font-mono text-xs text-fd-muted-foreground">{node.detail}</p>
            </div>
          </div>
          {index < nodes.length - 1 ? (
            <div
              aria-hidden="true"
              className="h-6 w-px bg-gradient-to-b from-brand/60 to-fd-border sm:h-px sm:w-10 sm:bg-gradient-to-r lg:w-16"
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How it works"
      title="From localhost to a link in three steps"
      description="Your laptop only makes outbound connections. No ports to open, no router settings."
    >
      <Reveal>
        <FlowDiagram />
      </Reveal>
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 0.08} className="h-full">
              <Card className="h-full">
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-fd-border font-mono text-sm text-brand">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-fd-muted-foreground">{step.body}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
