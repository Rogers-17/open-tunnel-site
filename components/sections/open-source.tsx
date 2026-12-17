import { Bug, Code2, Package, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { site } from '@/lib/site';
import { formatStars, getGitHubStars, getNpmVersion } from '@/lib/stats';

const links: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Star, label: 'Star on GitHub', href: site.links.github },
  { icon: Bug, label: 'Open an issue', href: site.links.newIssue },
  { icon: Code2, label: 'Read the code', href: `${site.links.github}/tree/main/src` },
  { icon: Package, label: 'npm package', href: site.links.npm },
];

export async function OpenSource() {
  const [stars, version] = await Promise.all([getGitHubStars(), getNpmVersion()]);

  const stats = [
    { label: 'GitHub stars', value: stars === null ? '—' : formatStars(stars) },
    { label: 'Latest version', value: version === null ? '—' : `v${version}` },
    { label: 'License', value: 'MIT' },
    { label: 'Runtime dependencies', value: '0' },
  ];

  return (
    <Section
      id="open-source"
      eyebrow="Open source"
      title="Built in the open"
      description="Read every line that touches your traffic. Bug reports, ideas and pull requests are welcome."
    >
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-fd-border bg-fd-border lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-fd-card p-6 lg:p-8">
              <dt className="text-sm text-fd-muted-foreground">{stat.label}</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-fd-border px-4 text-sm font-medium transition-colors hover:bg-fd-accent"
              >
                <link.icon className="size-4 text-brand" aria-hidden="true" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
