import { describe, expect, it } from 'vitest';
import { altPath, countLabel, localePath, pageTitle, t, ui } from '../src/i18n/ui';

describe('altPath', () => {
  it('points each page at its twin in the other language', () => {
    expect(altPath('/', 'en')).toBe('/ar/');
    expect(altPath('/ar/', 'ar')).toBe('/');
    expect(altPath('/kairos/', 'en')).toBe('/ar/kairos/');
    expect(altPath('/ar/kairos/', 'ar')).toBe('/kairos/');
  });
});

describe('localePath', () => {
  it('adds /ar only for Arabic', () => {
    expect(localePath('ar', '/kairos/')).toBe('/ar/kairos/');
    expect(localePath('en', '/kairos/')).toBe('/kairos/');
    expect(localePath('ar', '/')).toBe('/ar/');
  });
});

describe('t', () => {
  it('names the other language on the switch', () => {
    expect(t('ar')['nav.lang']).toBe('English');
    expect(t('en')['nav.lang']).toBe('العربية');
  });

  it('has the same keys in both languages', () => {
    expect(Object.keys(t('ar')).sort()).toEqual(Object.keys(t('en')).sort());
  });
});

describe('countLabel', () => {
  it('counts in Arabic with the right noun form', () => {
    const forms = (noun: 'tool' | 'translation' | 'result') => [1, 2, 3, 11, 100].map((n) => countLabel(n, noun, 'ar'));
    expect(forms('tool')).toEqual(['أداة واحدة', 'أداتان', '3 أدوات', '11 أداة', '100 أداة']);
    expect(forms('translation')).toEqual(['ترجمة واحدة', 'ترجمتان', '3 ترجمات', '11 ترجمة', '100 ترجمة']);
    expect(forms('result')).toEqual(['نتيجة واحدة', 'نتيجتان', '3 نتائج', '11 نتيجة', '100 نتيجة']);
    expect(countLabel(0, 'result', 'ar')).toBe('ما فيه نتائج');
  });

  it('counts in English', () => {
    expect(countLabel(1, 'tool', 'en')).toBe('1 tool');
    expect(countLabel(2, 'tool', 'en')).toBe('2 tools');
    expect(countLabel(1, 'result', 'en')).toBe('1 result');
    expect(countLabel(0, 'result', 'en')).toBe('No results');
  });
});

describe('pageTitle', () => {
  it('ends Arabic titles in سَمَر and English ones in Samar', () => {
    expect(pageTitle(null, 'ar')).toBe('سَمَر');
    expect(pageTitle('تعريباتي', 'ar')).toBe('تعريباتي · سَمَر');
    expect(pageTitle(null, 'en')).toBe('Samar');
    expect(pageTitle('Kairos', 'en')).toBe('Kairos · Samar');
  });

  it('no longer names the site BasilForge or صياغة anywhere a visitor reads', () => {
    expect(JSON.stringify(ui)).not.toMatch(/BasilForge|صياغة/);
  });
});
