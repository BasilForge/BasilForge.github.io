import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getTranslation, translations } from '../src/translations';
import { mgs1 } from '../src/translations/mgs1';

const media = (slug: string, file: string) => `public/media/${slug}/${file}`;
const arabic = /[؀-ۿ]/;

/** Every string anywhere inside a value, with its path. */
function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`));
}

describe('translations', () => {
  it('has unique slugs', () => {
    expect(new Set(translations.map((t) => t.slug)).size).toBe(translations.length);
  });

  it('finds a translation by its slug', () => {
    expect(getTranslation('mgs1')).toBe(mgs1);
    expect(getTranslation('nope')).toBeUndefined();
  });

  it('has every picture it names', () => {
    for (const t of translations) {
      expect(existsSync(media(t.slug, t.poster)), t.poster).toBe(true);
      for (const p of t.pairs)
        for (const lang of ['en', 'ar']) expect(existsSync(media(t.slug, `p-${p.id}-${lang}.png`)), p.id).toBe(true);
      for (const g of t.gallery)
        for (const size of ['', '-640']) expect(existsSync(media(t.slug, `g-${g.id}${size}.webp`)), g.id).toBe(true);
    }
  });

  it('serves its patch from the site itself, named with its version', () => {
    for (const t of translations) {
      expect(t.download.file, t.slug).toMatch(/^\/downloads\/[\w.-]+\.zip$/);
      expect(t.download.file, t.slug).toContain(`v${t.download.version}`);
      expect(existsSync(`public${t.download.file}`), t.download.file).toBe(true);
    }
  });

  it('writes what the visitor reads in Arabic', () => {
    const machine = /^\.(slug|latinName|addedAt|poster|edition|download\.|beforeAfter\.(en|ar)$|platforms\.|pairs\.\d+\.id|gallery\.\d+\.id|covers\.\d+\.icon|status\.)/;
    for (const t of translations)
      for (const [path, text] of strings(t)) if (!machine.test(path)) expect(arabic.test(text), `${t.slug}${path}`).toBe(true);
  });

  it('shows the Metal Gear Solid work in full, and with the big before/after slider on real captures', () => {
    expect(mgs1.install).toHaveLength(3);
    expect(mgs1.covers).toHaveLength(4);
    expect(mgs1.pairs).toHaveLength(6);
    expect(mgs1.gallery).toHaveLength(8);
    expect(mgs1.beforeAfter, 'the big slider: real English and Arabic captures of the first codec call').toBeDefined();
    for (const f of [mgs1.beforeAfter!.en, mgs1.beforeAfter!.ar]) expect(existsSync(media('mgs1', f)), f).toBe(true);
  });
});
