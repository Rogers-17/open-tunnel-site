import { Presentation, Smartphone, Webhook } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Card, Section } from '@/components/section';

const useCases: { icon: LucideIcon; title: string; body: string; note?: string }[] = [
  {
    icon: Smartphone,
    title: 'Test on your phone',
    body: 'Open your dev server on a real device over mobile data. Edit a file and watch the phone update.',
  },
  {
    icon: Presentation,
    title: 'Show a client your work',
    body: 'Send a link instead of deploying a preview. They see exactly what is on your screen, live.',
  },
  {
    icon: Webhook,
    title: 'Receive webhooks',
    body: 'Point Stripe, GitHub or Slack at your laptop and debug handlers locally.',
    note: 'Use a token and --name on your own gateway for a stable URL. Anonymous links change every run.',
  },
];

export function UseCases() {
  return (
    <Section id="use-cases" eyebrow="Use cases" title="Made for the moments you need a real URL">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
        {useCases.map((useCase, index) => (
          <li key={useCase.title}>
            <Reveal delay={index * 0.08} className="h-full">
              <Card className="flex h-full flex-col">
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-fd-border bg-fd-background">
                  <useCase.icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{useCase.title}</h3>
                <p className="mt-2 leading-relaxed text-fd-muted-foreground">{useCase.body}</p>
                {useCase.note ? (
                  <p className="mt-4 border-t border-fd-border pt-4 text-sm text-fd-muted-foreground">
                    {useCase.note}
                  </p>
                ) : null}
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
