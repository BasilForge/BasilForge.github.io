// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { bindCatalog } from '../src/scripts/catalog';

const names = ['ميتال قير سوليد', 'بيرسونا', 'زيلدا', 'كاسلفانيا', 'سايلنت هيل', 'فاينل فانتسي', 'دراغون كويست', 'ريزدنت إيفل', 'أوكامي', 'شينمو'];

function item(name: string, i: number): string {
  const facets = i === 0 ? 'pc done' : i % 2 ? 'mobile wip' : 'pc done';
  const latin = i === 0 ? 'Metal Gear Solid' : `Game ${i}`;
  return `<li data-catalog-item data-name="${name}" data-keywords="${latin}" data-facets="${facets}" data-added="2026-12-${String(10 + i).padStart(2, '0')}">${name}</li>`;
}

function page(withToolbar: boolean): HTMLElement {
  document.documentElement.lang = 'ar';
  document.body.innerHTML = `<div data-catalog>
    ${
      withToolbar
        ? `<div class="catalog-toolbar" data-toolbar>
        <input type="search" data-search />
        <button type="button" data-facet-all aria-pressed="true">الكل</button>
        <button type="button" data-facet="wip" data-group="status" aria-pressed="false">قيد العمل</button>
        <button type="button" data-facet="done" data-group="status" aria-pressed="false">مكتملة</button>
        <select data-sort><option value="new">الأحدث</option><option value="az">أ - ي</option></select>
      </div>
      <p data-count></p>`
        : ''
    }
    <ul data-grid>${names.map(item).join('')}</ul>
  </div>`;
  return document.querySelector<HTMLElement>('[data-catalog]')!;
}

const visible = () => [...document.querySelectorAll<HTMLElement>('[data-catalog-item]')].filter((el) => !el.hidden);
const type = (text: string) => {
  const input = document.querySelector<HTMLInputElement>('[data-search]')!;
  input.value = text;
  input.dispatchEvent(new Event('input'));
};

describe('bindCatalog', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('filters as you type', () => {
    bindCatalog(page(true));
    type('ميتال');
    expect(visible().map((el) => el.dataset.name)).toEqual(['ميتال قير سوليد']);
    expect(document.querySelector('[data-count]')!.textContent).toBe('نتيجة واحدة');
    type('');
    expect(visible()).toHaveLength(10);
    expect(document.querySelector('[data-count]')!.textContent).toBe('10 نتائج');
  });

  it('keeps one chip per group and lets "all" clear them', () => {
    bindCatalog(page(true));
    const wip = document.querySelector<HTMLButtonElement>('[data-facet="wip"]')!;
    const done = document.querySelector<HTMLButtonElement>('[data-facet="done"]')!;
    wip.click();
    expect(visible()).toHaveLength(5);
    expect(wip.getAttribute('aria-pressed')).toBe('true');
    done.click();
    expect(wip.getAttribute('aria-pressed')).toBe('false');
    expect(visible()).toHaveLength(5);
    expect(visible()[0].dataset.facets).toContain('done');
    document.querySelector<HTMLButtonElement>('[data-facet-all]')!.click();
    expect(visible()).toHaveLength(10);
    expect(done.getAttribute('aria-pressed')).toBe('false');
  });

  it('reorders the grid when the sort changes', () => {
    bindCatalog(page(true));
    const select = document.querySelector<HTMLSelectElement>('[data-sort]')!;
    select.value = 'new';
    select.dispatchEvent(new Event('change'));
    expect(visible()[0].dataset.name).toBe('شينمو');
    select.value = 'az';
    select.dispatchEvent(new Event('change'));
    expect(visible()[0].dataset.name).toBe('أوكامي');
  });

  it('does nothing on a wing with no toolbar', () => {
    const root = page(false);
    expect(() => bindCatalog(root)).not.toThrow();
    expect(visible()).toHaveLength(10);
  });
});
