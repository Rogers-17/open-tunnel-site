import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { site } from '@/lib/site';

/**
 * Every competitor cell must be backed by one of the sources below. When a source does not
 * state something, the cell is "—" rather than a guess. Re-check before changing `asOf`.
 */
const asOf = 'December 2026';

const sources = [
  { label: 'ngrok: free plan limits', href: 'https://ngrok.com/docs/pricing-limits/free-plan-limits' },
  { label: 'ngrok: pricing and limits', href: 'https://ngrok.com/docs/guides/licensing/' },
  { label: 'localtunnel client README', href: 'https://github.com/localtunnel/localtunnel' },
  { label: 'localtunnel server README', href: 'https://github.com/localtunnel/server' },
];

interface Row {
  label: string;
  openTunnel: string;
  ngrok: string;
  localtunnel: string;
}

const rows: Row[] = [
  {
    label: 'Source code',
    openTunnel: 'MIT: client and gateway',
    ngrok: '—',
    localtunnel: 'MIT: client and server',
  },
  {
    label: 'Where the server runs',
    openTunnel: 'Your own gateway (guide included)',
    ngrok: 'The ngrok cloud service',
    localtunnel: 'Public server, or self-host localtunnel/server',
  },
  {
    label: 'Choose your subdomain',
    openTunnel: 'Yes, --name with a token on your gateway',
    ngrok: 'Free plan: one auto-assigned dev domain, not customisable',
    localtunnel: '--subdomain requests one, if available',
  },
  {
    label: 'Visitor warning page',
    openTunnel: 'Anonymous links only, page loads only',
    ngrok: 'Free plan: browser GET requests, 7-day cookie',
    localtunnel: '—',
  },
  {
    label: 'Traffic allowance',
    openTunnel: `Set by your server. Public test gateway: ${site.limits.anonymousTrafficMb} MB per link`,
    ngrok: 'Free plan: 1 GB data transfer out per month',
    localtunnel: '—',
  },
];

export function Comparison() {
  return (
    <Section
      id="comparison"
      eyebrow="Comparison"
      title="How it compares"
      description="Open Tunnel is for people who want to run their own gateway. If you would rather not run a server, the hosted services are a fine choice."
    >
      <Reveal>
        <p className="mb-3 text-sm text-fd-muted-foreground md:hidden" aria-hidden="true">
          Scroll the table sideways to compare →
        </p>
        <div className="overflow-x-auto rounded-xl border border-fd-border" tabIndex={0} aria-label="Comparison table, scrolls sideways">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">Open Tunnel compared with ngrok and localtunnel, as of {asOf}</caption>
            <thead className="bg-fd-card">
              <tr>
                <th scope="col" className="w-[22%] px-5 py-4 font-medium text-fd-muted-foreground">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-brand">
                  Open Tunnel
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  ngrok
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  localtunnel
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-fd-border">
                  <th scope="row" className="px-5 py-4 align-top font-medium">
                    {row.label}
                  </th>
                  <td className="px-5 py-4 align-top">{row.openTunnel}</td>
                  <td className="px-5 py-4 align-top text-fd-muted-foreground">{row.ngrok}</td>
                  <td className="px-5 py-4 align-top text-fd-muted-foreground">{row.localtunnel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-fd-muted-foreground">
          <p>
            As of {asOf}. “—” means the cited documentation does not say. Sources:{' '}
            {sources.map((source, index) => (
              <span key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-fd-border underline-offset-4 hover:text-fd-foreground"
                >
                  {source.label}
                </a>
                {index < sources.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
