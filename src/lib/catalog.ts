/** A wing shows its search, filters and sort only from this many items; under it a toolbar is clutter. */
export const TOOLBAR_MIN = 9;

export interface CatalogItem {
  name: string;
  /** Other words that should find the item, such as its Latin name. */
  keywords: string;
  facets: string[];
  addedAt: string;
  downloads?: number;
}

export type SortKey = 'new' | 'az' | 'downloads';

/** Lowercase, without Arabic marks or tatweel, with every alef form as ا and ى as ي, so spelling variants match. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .trim();
}

export function filterItems(items: CatalogItem[], query: string, facets: string[]): CatalogItem[] {
  const q = normalize(query);
  return items.filter(
    (item) => normalize(`${item.name} ${item.keywords}`).includes(q) && facets.every((f) => item.facets.includes(f)),
  );
}

export function sortItems(items: CatalogItem[], by: SortKey): CatalogItem[] {
  const sorted = [...items];
  if (by === 'new') sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  else if (by === 'az') sorted.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  else sorted.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0));
  return sorted;
}
