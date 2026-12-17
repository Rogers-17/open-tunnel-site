import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/button-link';
import { CopyCommand } from '@/components/copy-command';
import { GitHubIcon } from '@/components/github-stars';
import { Reveal } from '@/components/reveal';
import { Container, Eyebrow } from '@/components/section';
import { TerminalDemo } from '@/components/terminal-demo';
import { docsLinks, site } from '@/lib/site';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 lg:pt-32 lg:pb-32">
      {/* Soft light behind the headline: the light at the end of the tunnel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[760px] bg-[radial-gradient(ellipse_32%_45%_at_40%_45%,var(--color-glow-a),transparent_100%),radial-gradient(ellipse_28%_40%_at_62%_50%,var(--color-glow-b),transparent_100%)]"
      />
      <Container>
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <Eyebrow>Open source · Self-hostable · MIT</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-[56px] lg:text-[72px]"
            >
              {site.tagline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-fd-muted-foreground">
              {site.description}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <CopyCommand command={site.command} />
            <p className="mt-3 text-sm text-fd-muted-foreground">
              Uses the public test gateway ({site.limits.anonymousMinutes}-minute links). Run your own for
              permanent names.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={docsLinks.quickStart}>
                Get started
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={site.links.github} variant="secondary">
                <GitHubIcon className="size-4" />
                View on GitHub
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mx-auto mt-16 max-w-4xl lg:mt-20">
          <TerminalDemo />
        </Reveal>
      </Container>
    </section>
  );
}
