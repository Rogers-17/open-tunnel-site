import 'server-only';
import { site } from './site';

/** Refresh live numbers at most once an hour. */
const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

async function fetchJson(url: string, headers: Record<string, string> = {}): Promise<unknown> {
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json', ...headers },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    // The page must render even when GitHub or npm is unreachable.
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** Star count of the package repository, or null when unavailable. */
export async function getGitHubStars(): Promise<number | null> {
  const headers: Record<string, string> = { 'User-Agent': 'open-tunnel-site' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const data = await fetchJson(
    `https://api.github.com/repos/${site.repo.owner}/${site.repo.name}`,
    headers,
  );
  const stars = isRecord(data) ? data.stargazers_count : undefined;
  return typeof stars === 'number' ? stars : null;
}

/** Latest published npm version, or null when unavailable. */
export async function getNpmVersion(): Promise<string | null> {
  const data = await fetchJson(`https://registry.npmjs.org/${site.packageName}/latest`);
  const version = isRecord(data) ? data.version : undefined;
  return typeof version === 'string' ? version : null;
}

export function formatStars(stars: number): string {
  if (stars < 1000) return String(stars);
  return `${(stars / 1000).toFixed(stars < 10_000 ? 1 : 0).replace(/\.0$/, '')}k`;
}
