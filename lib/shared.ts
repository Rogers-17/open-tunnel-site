import { createGetUrl } from 'fumadocs-core/source';
import { site } from './site';

export const appName = site.name;
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

/** Where the docs content lives, for "Edit on GitHub" links. */
export const gitConfig = {
  user: 'Rogers-17',
  repo: 'open-tunnel-site',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
