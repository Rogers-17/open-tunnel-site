/**
 * Single source of truth for the copy that must match the open-tunnel package:
 * commands, URLs and limits. Update this file when the package changes.
 */

const repo = 'https://github.com/Rogers-17/open-tunnel';

export const site = {
  name: 'Open Tunnel',
  tagline: 'Your localhost, anywhere.',
  description:
    'Expose your local dev server through a public HTTPS URL in seconds. Open source, self-hostable, and built for developers.',
  url: 'https://tunnel.mohammednrogers.online',

  packageName: '@rogers-17/open-tunnel',
  publicGateway: 'https://rogers-tunnel.duckdns.org',
  command: 'npx @rogers-17/open-tunnel 3000 --server https://rogers-tunnel.duckdns.org',
  installCommand: 'npm install -g @rogers-17/open-tunnel',
  nodeVersion: '22',

  repo: { owner: 'Rogers-17', name: 'open-tunnel' },

  links: {
    github: repo,
    issues: `${repo}/issues`,
    newIssue: `${repo}/issues/new`,
    changelog: `${repo}/blob/main/CHANGELOG.md`,
    contributing: `${repo}/pulls`,
    npm: 'https://www.npmjs.com/package/@rogers-17/open-tunnel',
    siteRepo: 'https://github.com/Rogers-17/open-tunnel-site',
    author: 'https://github.com/Rogers-17',
    portfolio: 'https://mohammednrogers.online',
  },

  limits: {
    anonymousMinutes: 60,
    anonymousPerIp: 2,
    anonymousPerHourPerIp: 10,
    anonymousPerGateway: 20,
    anonymousTrafficMb: 500,
    tunnelsPerToken: 5,
    socketsPerTunnel: 10,
    requestsPerMinutePerIp: 300,
    nameHoldSeconds: 30,
  },
} as const;

export const docsLinks = {
  quickStart: '/docs/quick-start',
  cli: '/docs/cli',
  selfHosting: '/docs/self-hosting',
  openMode: '/docs/open-mode',
  security: '/docs/security',
  shareWithoutToken: '/docs/share-without-a-token',
  shareWithToken: '/docs/share-with-a-token',
} as const;
