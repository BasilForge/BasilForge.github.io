// Checks the built site in dist/: every page there, Arabic pages right to left, language twins linked, every local
// link and picture present, numbers isolated from the text around them, and no broken values. Exit 1 with the list.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOLBAR_MIN } from '../src/lib/catalog.ts';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const site = 'https://basilforge.github.io';
const pages = ['index.html', 'ar/index.html', 'kairos/index.html', 'ar/kairos/index.html', 'tools/index.html', 'ar/tools/index.html'];
// Translation pages exist in Arabic only: no English twin, and the language link goes to the English home. Each one
// found in the build is checked, so a new translation needs no line here.
const translations = join(dist, 'ar/translations');
const arabicOnly = [
  'ar/translations/index.html',
  ...(existsSync(translations) ? readdirSync(translations, { withFileTypes: true }) : [])
    .filter((entry) => entry.isDirectory())
    .map((entry) => `ar/translations/${entry.name}/index.html`),
];
const problems = [];

function fileFor(url) {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (!path) return null;
  return join(dist, path.endsWith('/') ? `${path}index.html` : path);
}

for (const page of [...pages, ...arabicOnly, '404.html']) {
  if (!existsSync(join(dist, page))) problems.push(`missing page: ${page}`);
}

for (const page of [...pages, ...arabicOnly, '404.html']) {
  const file = join(dist, page);
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  // The site is سَمَر / Samar: the old names stay only in links (the GitHub account), and the tab icon is the new mark.
  if (/BasilForge|صياغة/.test(html.replace(/href="[^"]*"/g, ''))) problems.push(`${page}: still shows the old name BasilForge or صياغة`);
  if (!html.includes('href="/icon-samar.svg"')) problems.push(`${page}: the tab icon is not the السمر mark`);
  // The site opens in Arabic: a first visit to the English home goes to /ar/, unless the visitor chose English.
  const toArabic = html.includes("location.replace('/ar/')");
  if (page === 'index.html' ? !toArabic : toArabic)
    problems.push(`${page}: ${page === 'index.html' ? 'a first visit does not open in Arabic' : 'only the English home sends visitors to Arabic'}`);

  if (pages.includes(page)) {
    const arabic = page.startsWith('ar/');
    if (arabic && !/<html lang="ar" dir="rtl"/.test(html)) problems.push(`${page}: not lang="ar" dir="rtl"`);
    if (!arabic && !/<html lang="en" dir="ltr"/.test(html)) problems.push(`${page}: not lang="en" dir="ltr"`);
    for (const lang of ['en', 'ar']) {
      if (!new RegExp(`<link rel="alternate" hreflang="${lang}"`).test(html)) problems.push(`${page}: no hreflang ${lang}`);
    }
  }

  if (arabicOnly.includes(page)) {
    if (!/<html lang="ar" dir="rtl"/.test(html)) problems.push(`${page}: not lang="ar" dir="rtl"`);
    if (/<link rel="alternate" hreflang="(en|x-default)"/.test(html)) problems.push(`${page}: points at an English twin it does not have`);
    if (!/<a class="lang" href="\/"/.test(html)) problems.push(`${page}: the English link does not go to the English home`);
  }

  if (page === 'index.html' || page === 'ar/index.html') {
    const doors = [...html.matchAll(/<a class="card door" href="([^"]*)"/g)].map((m) => m[1]);
    const tools = page === 'index.html' ? '/tools/' : '/ar/tools/';
    if (doors.join(' ') !== `${tools} /ar/translations/`) problems.push(`${page}: the doors are not Tools and Translations: ${doors}`);
    // On the English home the Translations door leads to Arabic pages, but its own words are English.
    const trDoor = html.match(/<a class="card door" href="\/ar\/translations\/"[^>]*>/)?.[0] ?? '';
    if (page === 'index.html' && (!trDoor.includes('hreflang="ar"') || /\slang="ar"/.test(trDoor)))
      problems.push(`${page}: the Translations door must say hreflang="ar" and keep its English text English: ${trDoor}`);
  }

  // Under TOOLBAR_MIN items a wing shows no search or filters (Astro still inlines their CSS, so look for the element).
  const items = html.match(/data-catalog-item/g)?.length ?? 0;
  if (items > 0 && items < TOOLBAR_MIN && /<div class="catalog-toolbar"/.test(html))
    problems.push(`${page}: a search bar over ${items} item(s)`);

  for (const [tag] of html.matchAll(/<a[^>]*data-translation-download[^>]*>/g)) {
    // A translation's patch lives on the site itself (the owner's choice: no page for it anywhere else); the local-link
    // check below makes sure the file is there.
    if (!/href="\/downloads\/[^"]+\.zip"/.test(tag) || !/\sdownload[\s>]/.test(tag))
      problems.push(`${page}: Download is not a patch file on this site: ${tag}`);
  }

  for (const [, attr, value] of html.matchAll(/\s(href|src|srcset|poster)="([^"]*)"/g)) {
    const urls = attr === 'srcset' ? value.split(',').map((part) => part.trim().split(/\s+/)[0]) : [value];
    for (let url of urls) {
      if (url.startsWith(site)) url = url.slice(site.length) || '/';
      if (!url.startsWith('/') || url.startsWith('//')) continue;
      const target = fileFor(url);
      if (target && !existsSync(target)) problems.push(`${page}: ${attr} ${url} has no file`);
    }
  }

  for (const [tag] of html.matchAll(/<span[^>]*data-stat="[^"]*"[^>]*>/g)) {
    // Isolated from the text around it: "ltr" for a bare version, "auto" for a value with words ("112 ميقابايت").
    if (!/dir="(ltr|auto)"/.test(tag)) problems.push(`${page}: number without its own direction: ${tag}`);
  }

  // Before the page's script asks GitHub (or when GitHub refuses), Download must still give the newest installer.
  for (const [tag] of html.matchAll(/<a[^>]*data-setup-link[^>]*>/g)) {
    if (!tag.includes('href="https://github.com/BasilForge/Kairos/releases/latest/download/Kairos-Setup.exe"'))
      problems.push(`${page}: Download not pointed at the latest installer: ${tag}`);
  }

  const text = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const bad of ['undefined', 'NaN', '[object']) {
    if (text.includes(bad)) problems.push(`${page}: contains "${bad}"`);
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`dist ok: ${pages.length + arabicOnly.length + 1} pages checked`);
