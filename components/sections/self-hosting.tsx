import { ArrowRight, Check } from 'lucide-react';
import { ButtonLink } from '@/components/button-link';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { docsLinks } from '@/lib/site';

const points = [
  'Any small VPS works: an EC2 t3.micro is plenty',
  'Caddy handles HTTPS certificates automatically',
  'systemd keeps the gateway running and restarts it',
  'A free DuckDNS name works if you have no domain',
  'Optional open mode lets anyone share, with limits',
];

type Token = { text: string; tone?: 'muted' | 'accent' | 'prompt' };

const code: Token[][] = [
  [{ text: '# /etc/open-tunnel.env (mode 600)', tone: 'muted' }],
  [{ text: 'OPEN_TUNNEL_PUBLIC_URL=' }, { text: 'https://tunnel.example.com', tone: 'accent' }],
  [{ text: 'OPEN_TUNNEL_TOKENS=' }, { text: '<32+ character token>', tone: 'accent' }],
  [],
  [{ text: '$ ', tone: 'prompt' }, { text: 'sudo npm install -g @rogers-17/open-tunnel' }],
  [{ text: '$ ', tone: 'prompt' }, { text: 'sudo systemctl enable --now open-tunnel' }],
  [{ text: '$ ', tone: 'prompt' }, { text: 'curl https://tunnel.example.com/healthz' }],
  [{ text: 'ok', tone: 'muted' }],
];

const toneClass = {
  muted: 'text-fd-muted-foreground',
  accent: 'text-brand',
  prompt: 'text-fd-muted-foreground select-none',
} as const;

export function SelfHosting() {
  return (
    <Section
      id="self-hosting"
      eyebrow="Self-hosting"
      title="Your domain, your server, your rules"
      description="The gateway is one Node.js process behind Caddy. Set it up once in about 20 minutes, then share from any laptop with a token."
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <ul className="space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href={docsLinks.selfHosting}>
              Read the self-hosting guide
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-card">
            <div className="flex h-11 items-center border-b border-fd-border px-4 font-mono text-xs text-fd-muted-foreground">
              ubuntu@gateway
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:p-6">
              <code>
                {code.map((line, index) => (
                  <span key={index} className="block">
                    {line.length === 0
                      ? ' '
                      : line.map((token, tokenIndex) => (
                          <span key={tokenIndex} className={token.tone ? toneClass[token.tone] : undefined}>
                            {token.text}
                          </span>
                        ))}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
