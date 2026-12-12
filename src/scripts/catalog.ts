import { countLabel, type Lang } from '../i18n/ui';
import { filterItems, sortItems, type CatalogItem, type SortKey } from '../lib/catalog';

/**
 * A wing's search, chips and sort over its grid. The items carry their own data (data-name, data-keywords,
 * data-facets, data-added, data-downloads); chips are one per data-group, and data-facet-all clears them.
 * A wing without a toolbar is left as it is.
 */
export function bindCatalog(root: ParentNode): void {
  const toolbar = root.querySelector<HTMLElement>('[data-toolbar]');
  const grid = root.querySelector<HTMLElement>('[data-grid]');
  if (!toolbar || !grid) return;

  const search = toolbar.querySelector<HTMLInputElement>('[data-search]');
  const sort = toolbar.querySelector<HTMLSelectElement>('[data-sort]');
  const count = root.querySelector<HTMLElement>('[data-count]');
  const all = toolbar.querySelector<HTMLButtonElement>('[data-facet-all]');
  const chips = [...toolbar.querySelectorAll<HTMLButtonElement>('[data-facet]')];
  const lang: Lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

  const entries = [...grid.querySelectorAll<HTMLElement>('[data-catalog-item]')].map((el) => {
    const downloads = el.dataset.downloads;
    const item: CatalogItem = {
      name: el.dataset.name ?? '',
      keywords: el.dataset.keywords ?? '',
      facets: (el.dataset.facets ?? '').split(' ').filter(Boolean),
      addedAt: el.dataset.added ?? '',
      downloads: downloads === undefined ? undefined : Number(downloads),
    };
    return { el, item };
  });
  const elementOf = new Map(entries.map(({ el, item }) => [item, el]));
  const items = entries.map((e) => e.item);

  const update = () => {
    const chosen = chips.filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.dataset.facet!);
    all?.setAttribute('aria-pressed', String(chosen.length === 0));
    const shown = new Set(filterItems(items, search?.value ?? '', chosen));
    for (const item of sortItems(items, (sort?.value as SortKey) || 'new')) {
      const el = elementOf.get(item)!;
      el.hidden = !shown.has(item);
      grid.append(el);
    }
    if (count) count.textContent = countLabel(shown.size, 'result', lang);
  };

  search?.addEventListener('input', update);
  sort?.addEventListener('change', update);
  all?.addEventListener('click', () => {
    for (const c of chips) c.setAttribute('aria-pressed', 'false');
    update();
  });
  for (const chip of chips)
    chip.addEventListener('click', () => {
      const on = chip.getAttribute('aria-pressed') !== 'true';
      for (const c of chips) if (c.dataset.group === chip.dataset.group) c.setAttribute('aria-pressed', 'false');
      chip.setAttribute('aria-pressed', String(on));
      update();
    });

  currentSearch = search;
  if (!slashBound) {
    slashBound = true;
    document.addEventListener('keydown', onSlash);
  }
}

// "/" jumps to the search box, as on most catalogs, unless the visitor is already typing somewhere. One listener for
// the whole visit: pages change without reloading, so it follows the current page's box.
let currentSearch: HTMLInputElement | null = null;
let slashBound = false;

function onSlash(e: KeyboardEvent): void {
  const target = e.target as HTMLElement | null;
  if (e.key !== '/' || !currentSearch?.isConnected || target?.closest('input, textarea, select, [contenteditable]')) return;
  e.preventDefault();
  currentSearch.focus();
}
