import { describe, expect, it } from 'vitest';
import { filterItems, normalize, sortItems, TOOLBAR_MIN, type CatalogItem } from '../src/lib/catalog';

const mgs: CatalogItem = { name: 'ميتال قير سوليد', keywords: 'Metal Gear Solid', facets: ['pc', 'done'], addedAt: '2026-12-12', downloads: 5 };
const tool: CatalogItem = { name: 'أداة الصور', keywords: 'Photo tool', facets: ['pc', 'wip'], addedAt: '2026-11-01', downloads: 40 };
const game: CatalogItem = { name: 'بيرسونا', keywords: 'Persona', facets: ['mobile', 'done'], addedAt: '2026-12-01' };
const items = [tool, mgs, game];

describe('normalize', () => {
  it('drops diacritics and tatweel and folds alef and yaa forms', () => {
    expect(normalize('مِيتال قيـر')).toBe('ميتال قير');
    expect(normalize('أداة')).toBe('اداة');
    expect(normalize('إلى آخر مستوى')).toBe('الي اخر مستوي');
    expect(normalize('Metal')).toBe('metal');
  });
});

describe('filterItems', () => {
  it('finds an item by its Arabic name, spelled with or without marks, or by its Latin name', () => {
    for (const q of ['ميتال', 'مِيتال', 'metal', '  METAL ']) expect(filterItems(items, q, [])).toEqual([mgs]);
    expect(filterItems(items, 'اداة', [])).toEqual([tool]);
  });

  it('keeps only items that have every chosen facet', () => {
    expect(filterItems(items, '', ['pc', 'done'])).toEqual([mgs]);
    expect(filterItems(items, '', ['done'])).toEqual([mgs, game]);
  });

  it('returns everything for an empty query and no facets', () => {
    expect(filterItems(items, '', [])).toEqual(items);
  });
});

describe('sortItems', () => {
  it('orders by date, by name and by downloads without touching its input', () => {
    const before = [...items];
    expect(sortItems(items, 'new')).toEqual([mgs, game, tool]);
    expect(sortItems(items, 'az').map((i) => i.name)).toEqual(['أداة الصور', 'بيرسونا', 'ميتال قير سوليد']);
    expect(sortItems(items, 'downloads')).toEqual([tool, mgs, game]);
    expect(items).toEqual(before);
  });
});

describe('TOOLBAR_MIN', () => {
  it('is 9', () => expect(TOOLBAR_MIN).toBe(9));
});
