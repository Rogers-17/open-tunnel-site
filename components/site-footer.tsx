import Link from 'next/link';
import { Logo } from './logo';
import { Container } from './section';
import { docsLinks, site } from '@/lib/site';

interface FooterLink {
  label: string;
  href: string;
}

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'Quick start', href: docsLinks.quickStart },
      { label: 'Self-hosting', href: docsLinks.selfHosting },
      { label: 'Changelog', href: site.links.changelog },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: site.links.github },
      { label: 'npm', href: site.links.npm },
      { label: 'Issues', href: site.links.issues },
      { label: 'Website source', href: site.links.siteRepo },
    ],
  },
  {
    title: 'Author',
    links: [
      { label: 'Rogers-17 on GitHub', href: site.links.author },
      { label: 'mohammednrogers.online', href: site.links.portfolio },
    ],
  },
];

function FooterAnchor({ link }: { link: FooterLink }) {
  const className = 'text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground';
  if (link.href.startsWith('http')) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-fd-border">
      <Container className="grid grid-cols-1 gap-10 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">
            Share your local dev server at a public HTTPS URL, through a gateway you host yourself.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-medium">{column.title}</h2>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <FooterAnchor link={link} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="border-t border-fd-border py-6">
        <p className="text-sm text-fd-muted-foreground">MIT License · © 2026 Open Tunnel contributors</p>
      </Container>
    </footer>
  );
}
