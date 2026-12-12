import type { Lang } from '../i18n/ui';
import type { KairosStats } from './github';

export type StatKey = 'version' | 'date' | 'size' | 'downloads' | 'stars';

/** Arabic text with Western digits, as Gulf readers expect on a download page. */
const locale = (lang: Lang) => (lang === 'ar' ? 'ar-u-nu-latn' : 'en-US');

export function formatCount(n: number, lang: Lang): string {
  return new Intl.NumberFormat(locale(lang)).format(n);
}

/** Whole megabytes, or kilobytes under one megabyte (a text-only patch is often a few hundred). */
export function formatBytes(bytes: number, lang: Lang): string {
  const [unit, en, ar] = bytes < 1_048_576 ? [1024, 'KB', 'كيلوبايت'] : [1_048_576, 'MB', 'ميقابايت'];
  const n = formatCount(Math.round(bytes / unit), lang);
  return lang === 'ar' ? `${n} ${ar}` : `${n} ${en}`;
}

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), {
    day: 'numeric',
    month: lang === 'ar' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

/** Each number as the page writes it, keyed like the page's [data-stat] slots. */
export function formatStats(stats: KairosStats, lang: Lang): Record<StatKey, string> {
  return {
    version: `v${stats.version}`,
    date: formatDate(stats.publishedAt, lang),
    size: formatBytes(stats.setupBytes, lang),
    downloads: formatCount(stats.downloads, lang),
    stars: formatCount(stats.stars, lang),
  };
}
