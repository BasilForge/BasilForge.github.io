import { formatCount } from '../lib/format';

export type Lang = 'en' | 'ar';

const en = {
  'nav.lang': 'العربية',
  'nav.github': 'BasilForge on GitHub',
  'nav.discord': 'Kairos Discord server',
  'nav.home': 'BasilForge home',
  'nav.label': 'Main',
  'nav.skip': 'Skip to content',
  'gate.enter': 'Click to enter',
  'gate.silent': 'Enter without sound',
  'notFound.title': 'This page does not exist',
  'notFound.back': 'Back to the home page',
  download: 'Download',
  details: 'Details',
  'card.downloads': 'downloads on GitHub',
  'home.title': 'My Works',
  'home.description': 'Works by BasilForge, starting with Kairos: instant replay for Windows games.',
  'page.version': 'Version',
  'page.released': 'Released',
  'page.size': 'Size',
  'page.downloads': 'Downloads',
  'page.stars': 'GitHub stars',
  'page.onGithub': 'View on GitHub',
  'page.free': 'Free and open source · Windows 10 and 11',
  'page.watch': 'See it in action',
  'page.features': 'What it does',
  'page.whatsNew': 'New in',
  'page.requirements': 'Requirements',
  'page.support': 'Help and feedback',
  'page.discord': 'Ask on Discord',
  'page.report': 'Report a problem',
  'page.security': 'Report a security issue privately',
  'page.source': 'Source code',
  'page.ctaTitle': 'Ready for your next clip?',
  'doors.tools.title': 'Tools',
  'doors.tools.line': 'Windows apps for players.',
  'doors.tools.more': 'Kairos, and more to come',
  'doors.tr.title': 'Arabic game translations',
  'doors.tr.line': 'Whole games in Arabic. The pages are in Arabic.',
  'doors.tr.more': 'Metal Gear Solid, and more to come',
  'wing.back': 'Back to my works',
  'tools.title': 'My tools',
  'tools.free': 'all free',
  'tools.description': 'Free Windows tools by BasilForge, starting with Kairos.',
  'catalog.search': 'Search',
  'catalog.sort': 'Sort',
  'catalog.all': 'All',
  'catalog.sort.new': 'Newest',
  'catalog.sort.az': 'A–Z',
  'catalog.sort.downloads': 'Most downloaded',
};

type Ui = Record<keyof typeof en, string>;

const ar: Ui = {
  'nav.lang': 'English',
  'nav.github': 'BasilForge على جيت هاب',
  'nav.discord': 'سيرفر كايروس في ديسكورد',
  'nav.home': 'الصفحة الرئيسية',
  'nav.label': 'الروابط',
  'nav.skip': 'انتقل إلى المحتوى',
  'gate.enter': 'اضغط للدخول',
  'gate.silent': 'دخول بدون صوت',
  'notFound.title': 'هذه الصفحة غير موجودة',
  'notFound.back': 'ارجع إلى الصفحة الرئيسية',
  download: 'تحميل',
  details: 'التفاصيل',
  'card.downloads': 'تحميل من جيت هاب',
  'home.title': 'أعمالي',
  'home.description': 'أعمال BasilForge، وأولها كايروس: إعادة فورية لألعاب ويندوز.',
  'page.version': 'الإصدار',
  'page.released': 'تاريخ النشر',
  'page.size': 'الحجم',
  'page.downloads': 'التحميلات',
  'page.stars': 'نجوم جيت هاب',
  'page.onGithub': 'على جيت هاب',
  'page.free': 'مجاني ومفتوح المصدر · ويندوز 10 و11',
  'page.watch': 'شاهده وهو يعمل',
  'page.features': 'ماذا يقدّم',
  'page.whatsNew': 'الجديد في',
  'page.requirements': 'المتطلبات',
  'page.support': 'المساعدة والملاحظات',
  'page.discord': 'اسأل في ديسكورد',
  'page.report': 'أبلغ عن مشكلة',
  'page.security': 'أبلغ عن ثغرة أمنية بشكل خاص',
  'page.source': 'الكود المصدري',
  'page.ctaTitle': 'جاهز لمقطعك القادم؟',
  'doors.tools.title': 'الأدوات',
  'doors.tools.line': 'برامج ويندوز تخدم اللاعب.',
  'doors.tools.more': 'كايروس، وأدوات جاية',
  'doors.tr.title': 'الترجمات',
  'doors.tr.line': 'ألعاب كاملة بالعربي.',
  'doors.tr.more': 'ميتال قير سوليد، وألعاب جاية',
  'wing.back': 'رجوع لأعمالي',
  'tools.title': 'أدواتي',
  'tools.free': 'كلها مجانية',
  'tools.description': 'أدوات ويندوز مجانية من BasilForge، وأولها كايروس.',
  'catalog.search': 'ابحث في',
  'catalog.all': 'الكل',
  'catalog.sort': 'الترتيب',
  'catalog.sort.new': 'الأحدث',
  'catalog.sort.az': 'أ - ي',
  'catalog.sort.downloads': 'الأكثر تحميلًا',
};

export const ui: Record<Lang, Ui> = { en, ar };

export function t(lang: Lang): Ui {
  return ui[lang];
}

/** The same page in the given language: '/kairos/' for English, '/ar/kairos/' for Arabic. */
export function localePath(lang: Lang, path: string): string {
  return lang === 'ar' ? `/ar${path}` : path;
}

/** The twin of a page in the other language. */
export function altPath(path: string, lang: Lang): string {
  if (lang === 'ar') return path.replace(/^\/ar(?=\/)/, '');
  return localePath('ar', path);
}

export type CountNoun = 'tool' | 'translation' | 'result';

/** Arabic forms by plural category: one and two are words, few is the plural, the rest the singular. */
const arNouns: Record<CountNoun, { one: string; two: string; few: string; other: string }> = {
  tool: { one: 'أداة واحدة', two: 'أداتان', few: 'أدوات', other: 'أداة' },
  translation: { one: 'ترجمة واحدة', two: 'ترجمتان', few: 'ترجمات', other: 'ترجمة' },
  result: { one: 'نتيجة واحدة', two: 'نتيجتان', few: 'نتائج', other: 'نتيجة' },
};
const arRules = new Intl.PluralRules('ar');

/** "3 أدوات", "11 أداة", "2 tools": a count with its noun in the page's language. */
export function countLabel(n: number, noun: CountNoun, lang: Lang): string {
  const num = formatCount(n, lang);
  const forms = arNouns[noun];
  if (n === 0) return lang === 'en' ? `No ${noun}s` : `ما فيه ${forms.few}`;
  if (lang === 'en') return `${num} ${noun}${n === 1 ? '' : 's'}`;
  const rule = arRules.select(n);
  if (rule === 'one') return forms.one;
  if (rule === 'two') return forms.two;
  return `${num} ${rule === 'few' ? forms.few : forms.other}`;
}

/** The tab title: Arabic pages carry the Arabic name صياغة, English ones BasilForge. */
export function pageTitle(name: string | null, lang: Lang): string {
  if (lang === 'ar') return name ? `${name} · صياغة` : 'BasilForge · صياغة';
  return name ? `${name} · BasilForge` : 'BasilForge';
}
