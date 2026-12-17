# open-tunnel-site

The landing page and documentation for [Open Tunnel](https://github.com/Rogers-17/open-tunnel), live at
<https://tunnel.mohammednrogers.online>.

Built with Next.js, TypeScript, Tailwind CSS, [Fumadocs](https://fumadocs.dev), Motion and Lucide icons.

## Develop

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000> for the landing page and <http://localhost:3000/docs> for the docs.

| Command | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

## Where things live

| Path | Contents |
| --- | --- |
| `lib/site.ts` | Command, URLs and limits shown on the site. Update it when the package changes |
| `app/(home)` | Landing page |
| `components/sections` | Landing page sections |
| `content/docs` | Documentation pages (MDX). `meta.json` sets the sidebar order |
| `lib/stats.ts` | GitHub stars and npm version, cached for an hour, with a fallback |

## Environment

No variables are required. `GITHUB_TOKEN` (optional, server-only) raises the GitHub API rate limit for the star
count; see `.env.example`.

## Analytics

The site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) for page views. It sets no cookies. Nothing is
sent in development; it starts collecting once Analytics is enabled for the project on Vercel.

## Contributing

Fixes to the docs are welcome: every docs page has an "Edit on GitHub" link. Keep commands and limits identical to
the package's README.

## License

MIT
