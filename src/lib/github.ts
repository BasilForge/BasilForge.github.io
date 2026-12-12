import fallback from '../data/github-fallback.json';

export const REPO = 'BasilForge/Kairos';
export const SETUP_ASSET = 'Kairos-Setup.exe';
/** GitHub turns this into the newest release's file of that name. */
export function latestDownloadUrl(repo: string, asset: string): string {
  return `https://github.com/${repo}/releases/latest/download/${asset}`;
}

export const LATEST_SETUP_URL = latestDownloadUrl(REPO, SETUP_ASSET);

export interface KairosStats {
  version: string;
  publishedAt: string;
  setupBytes: number;
  setupUrl: string;
  downloads: number;
  stars: number;
}

/** The same numbers for any repository's release file. */
export type ReleaseStats = KairosStats;

interface Asset {
  name?: unknown;
  size?: unknown;
  download_count?: unknown;
  browser_download_url?: unknown;
}

interface Release {
  tag_name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  assets?: unknown;
}

function assetOf(release: Release | null | undefined, asset: string): Asset | undefined {
  if (!release || !Array.isArray(release.assets)) return undefined;
  return (release.assets as Asset[]).find((a) => a?.name === asset);
}

/**
 * The numbers the page shows, from GitHub's answers for the releases list and the repository. The version is the
 * newest published release that has the installer, so another kind of release (the captions runtime) never takes
 * its place even when GitHub calls it "Latest". Null when the answers are not usable.
 */
export function statsFrom(releases: unknown, repo: unknown, asset: string = SETUP_ASSET): KairosStats | null {
  if (!Array.isArray(releases)) return null;
  const stars = (repo as { stargazers_count?: unknown } | null)?.stargazers_count;
  if (typeof stars !== 'number') return null;

  const list = releases as Release[];
  const latest = list.find((r) => r && !r.draft && !r.prerelease && assetOf(r, asset));
  const setup = assetOf(latest, asset);
  if (
    !latest ||
    !setup ||
    typeof latest.tag_name !== 'string' ||
    typeof latest.published_at !== 'string' ||
    typeof setup.size !== 'number' ||
    typeof setup.browser_download_url !== 'string'
  ) {
    return null;
  }

  const downloads = list.reduce((sum, r) => {
    const count = assetOf(r, asset)?.download_count;
    return sum + (typeof count === 'number' ? count : 0);
  }, 0);

  return {
    version: latest.tag_name.replace(/^v/, ''),
    publishedAt: latest.published_at,
    setupBytes: setup.size,
    setupUrl: setup.browser_download_url,
    downloads,
    stars,
  };
}

const GITHUB_HEADERS = { Accept: 'application/vnd.github+json' };

/**
 * Asks GitHub for a repository's releases and the repository at once; throws when either is refused or unreachable.
 * Both answers are read to the end before giving up, so no request is left open behind the build.
 */
export async function fetchReleaseStats(
  repo: string,
  asset: string,
  fetchImpl: typeof fetch,
  headers: Record<string, string> = GITHUB_HEADERS,
): Promise<ReleaseStats | null> {
  const api = `https://api.github.com/repos/${repo}`;
  const answers = await Promise.allSettled(
    [`${api}/releases?per_page=100`, api].map(async (url) => {
      const response = await fetchImpl(url, { headers });
      const body = await response.text();
      if (!response.ok) throw new Error(`${url}: ${response.status}`);
      return JSON.parse(body) as unknown;
    }),
  );
  const [releases, repoInfo] = answers.map((answer) => {
    if (answer.status === 'rejected') throw answer.reason;
    return answer.value;
  });
  return statsFrom(releases, repoInfo, asset);
}

export function fetchKairosStats(fetchImpl: typeof fetch, headers?: Record<string, string>): Promise<KairosStats | null> {
  return fetchReleaseStats(REPO, SETUP_ASSET, fetchImpl, headers);
}

/** GitHub's numbers at build time; the saved ones when GitHub does not answer or answers with something unusable. */
async function loadReleaseStats(
  repo: string,
  asset: string,
  saved: ReleaseStats,
  fetchImpl: typeof fetch = fetch,
): Promise<ReleaseStats> {
  const headers: Record<string, string> = { ...GITHUB_HEADERS };
  const token = typeof process !== 'undefined' ? process.env.GITHUB_TOKEN : undefined;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    return (await fetchReleaseStats(repo, asset, fetchImpl, headers)) ?? saved;
  } catch {
    return saved;
  }
}

export function loadKairosStats(fetchImpl: typeof fetch = fetch): Promise<KairosStats> {
  return loadReleaseStats(REPO, SETUP_ASSET, fallback, fetchImpl);
}

const buildStats = new Map<string, Promise<ReleaseStats>>();

/** The numbers for this build: each release file is asked about once, and every page shows the same answer. */
export function releaseStatsForBuild(
  repo: string,
  asset: string,
  saved: ReleaseStats,
  fetchImpl?: typeof fetch,
): Promise<ReleaseStats> {
  const key = `${repo}/${asset}`;
  let stats = buildStats.get(key);
  if (!stats) buildStats.set(key, (stats = loadReleaseStats(repo, asset, saved, fetchImpl)));
  return stats;
}

export function kairosStatsForBuild(): Promise<KairosStats> {
  return releaseStatsForBuild(REPO, SETUP_ASSET, fallback);
}
