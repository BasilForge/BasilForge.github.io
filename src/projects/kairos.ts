import { DISCORD_URL } from '../lib/links';
import type { Project } from './types';

const repo = 'https://github.com/BasilForge/Kairos';

export const kairos: Project = {
  slug: 'kairos',
  name: 'Kairos',
  headline: { en: 'Your best plays, saved the moment they happen.', ar: 'أفضل لقطاتك، محفوظة لحظة حدوثها.' },
  tagline: {
    en: 'Instant replay for Windows games. Press a key or say your phrase to save the last minutes. Free, open source, offline.',
    ar: 'إعادة فورية لألعاب ويندوز. اضغط زرًّا أو قل جملتك ليُحفظ آخر ما لعبته. مجاني ومفتوح المصدر ويعمل دون إنترنت.',
  },
  summary: {
    en: 'Kairos keeps the last minutes of your game ready. Press your key or say your phrase and the clip is saved, then cut it, caption it and share it without leaving the app.',
    ar: 'يحتفظ كايروس بآخر دقائق لعبك جاهزة. اضغط زرّك أو قل جملتك فيُحفظ المقطع، ثم قصّه وأضف له ترجمة وشاركه دون أن تغادر البرنامج.',
  },
  logo: '/media/kairos/logo-dark.png',
  addedAt: '2026-11-01',
  ogImage: '/media/kairos/og.png',
  hero: {
    image: 'status',
    alt: {
      en: 'The Kairos Status page: instant replay running, with the latest clip and screenshot',
      ar: 'صفحة الحالة في كايروس: الإعادة الفورية تعمل، مع آخر مقطع وآخر لقطة شاشة',
    },
  },
  video: { src: '/media/kairos/trailer.mp4', poster: '/media/kairos/poster.webp', width: 1920, height: 1080 },
  features: [
    {
      id: 'smart-save',
      title: { en: 'Say it, and it’s saved', ar: 'قل جملتك ويُحفظ المقطع' },
      body: {
        en: 'Record your own phrase in any language or dialect, then say it mid-game to save the last minutes. It runs offline on your PC, and the phrase inside a sentence never saves by mistake.',
        ar: 'سجّل جملتك الخاصة بأي لغة أو لهجة، ثم قلها أثناء اللعب ليُحفظ آخر ما حدث. يعمل على جهازك دون إنترنت، ولا يحفظ إذا جاءت الجملة وسط كلامك.',
      },
      image: 'smart-save',
      alt: { en: 'Smart Save: testing your recorded phrase', ar: 'الحفظ الذكي: تجربة الجملة المسجّلة' },
    },
    {
      id: 'mixer',
      title: { en: 'A mixer for every sound', ar: 'خلاط لكل صوت' },
      body: {
        en: 'A row for each source: game, Discord, music, microphone or any app, each with its own level and, if you like, its own track. SteelSeries Sonar and GoXLR are set up by themselves.',
        ar: 'صف لكل مصدر: اللعبة وديسكورد والموسيقى والميكروفون وأي تطبيق، لكلٍّ مستواه، وعلى مسار مستقل إن أردت. ويُضبط تلقائيًا مع SteelSeries Sonar وGoXLR.',
      },
      image: 'mixer',
      alt: { en: 'The Audio page with a row per sound source', ar: 'صفحة الصوت وفيها صف لكل مصدر' },
    },
    {
      id: 'camera',
      title: { en: 'Your camera over the game', ar: 'كاميرتك فوق اللعبة' },
      body: {
        en: 'Put your webcam or phone in a corner, square or round, or on top of a 9:16 picture for shorts. Kairos opens it at its sharpest size, up to 1080p.',
        ar: 'ضع كاميرا الويب أو جوالك في زاوية، مربعة أو دائرية، أو أعلى صورة 9:16 للمقاطع القصيرة. ويفتحها كايروس بأوضح دقة لها حتى 1080p.',
      },
      image: 'camera',
      alt: { en: 'The Capture page with the camera in a corner', ar: 'صفحة الالتقاط والكاميرا في الزاوية' },
    },
    {
      id: 'quality',
      title: { en: 'Automatic quality', ar: 'جودة تلقائية' },
      body: {
        en: 'Kairos picks what your PC records best with, in H.264 that plays everywhere, up to 1440p. If a game takes the graphics card, it records lighter by itself instead of stuttering.',
        ar: 'يختار كايروس أفضل ما يسجّل به جهازك، بصيغة H.264 التي تعمل في كل مكان وحتى 1440p. وإذا استهلكت اللعبة كرت الشاشة، يخفّف التسجيل بنفسه بدل أن يتقطّع.',
      },
      image: 'quality',
      alt: { en: 'The Quality page: quality level and format, with H.264 recommended', ar: 'صفحة الجودة: مستوى الجودة والصيغة، وH.264 هي المقترحة' },
    },
    {
      id: 'editor',
      title: { en: 'Edit without leaving', ar: 'حرّر دون أن تغادر' },
      body: {
        en: 'Simple for quick cuts, or Advanced, a studio where every layer has its own track: text that moves, about 200 stickers, effects, transitions, a zoom that follows your pointer and captions for every voice.',
        ar: 'بسيط للقص السريع، أو متقدّم كاستوديو لكل طبقة فيه مسارها: نص يتحرك وقرابة 200 ملصق ومؤثرات وانتقالات وتكبير يتبع المؤشر وترجمة لكل صوت.',
      },
      image: 'editor',
      alt: { en: 'The editor with a title, captions and drawings on a VALORANT clip', ar: 'المحرّر مع عنوان وترجمة ورسومات على مقطع من فالورانت' },
    },
    {
      id: 'share',
      title: { en: 'Share in a click', ar: 'شارك بضغطة' },
      body: {
        en: 'Copy a clip sized for Discord or send a Discord link in one press, post to X, TikTok, Instagram or YouTube, or send clips to your phone with one QR code.',
        ar: 'انسخ المقطع بحجم يناسب ديسكورد أو أرسل رابطه بضغطة، وانشره في X وتيك توك وإنستغرام ويوتيوب، أو أرسله إلى جوالك برمز QR واحد.',
      },
      image: 'share',
      alt: { en: 'Copy for Discord with the size choices', ar: 'النسخ لديسكورد مع خيارات الحجم' },
    },
    {
      id: 'cloud',
      title: { en: 'Straight to your cloud', ar: 'إلى سحابتك مباشرة' },
      body: {
        en: 'Save to OneDrive, Dropbox or Google Drive in one click. OneDrive and Dropbox can free the copies on your PC.',
        ar: 'احفظ في OneDrive أو Dropbox أو Google Drive بضغطة واحدة، ويمكن لـ OneDrive وDropbox إخلاء النسخ من جهازك.',
      },
      image: 'cloud',
      alt: { en: 'The General page with the cloud choice', ar: 'الصفحة العامة مع خيار السحابة' },
    },
    {
      id: 'library',
      title: { en: 'Every clip, in order', ar: 'كل مقاطعك مرتّبة' },
      body: {
        en: 'Clips and screenshots by day and by game, a player that jumps where you click, and a size limit that moves the oldest to the Recycle Bin.',
        ar: 'المقاطع والصور حسب اليوم وحسب اللعبة، ومشغّل ينتقل حيث تضغط، وحدّ للحجم ينقل الأقدم إلى سلة المحذوفات.',
      },
      image: 'library',
      alt: { en: 'The Clips library by day and game', ar: 'مكتبة المقاطع حسب اليوم واللعبة' },
    },
  ],
  whatsNew: {
    version: '1.2',
    items: [
      {
        en: 'A new editor: Simple, with one-press tiles, or Advanced, a full studio with layers that move, stickers, effects and transitions.',
        ar: 'محرّر جديد: بسيط بأزرار بضغطة واحدة، أو متقدّم كاستوديو كامل بطبقات تتحرك وملصقات ومؤثرات وانتقالات.',
      },
      { en: 'Auto captions for every voice: your microphone, Discord and the game’s voice chat, Arabic too.', ar: 'ترجمة تلقائية لكل صوت: ميكروفونك وديسكورد ودردشة اللعبة الصوتية، والعربية أيضًا.' },
      { en: 'Steam achievements show as bronze, silver, gold or platinum trophies, over the game and in your clip.', ar: 'إنجازات ستيم تظهر ككؤوس برونزية وفضية وذهبية وبلاتينية، فوق اللعبة وفي مقطعك.' },
      { en: 'Vibrance for stronger colours, safe for online games, and ReShade looks for single-player games.', ar: 'حيوية الألوان لألوان أقوى وآمنة للألعاب الأونلاين، ومظاهر ReShade لألعاب اللاعب الواحد.' },
      { en: 'Steadier recording: a black picture comes back by itself, the replay survives a crash, and real HDR clips.', ar: 'تسجيل أثبت: الصورة السوداء ترجع بنفسها، والإعادة تنجو من الانهيار، ومقاطع HDR حقيقية.' },
      { en: 'Share to YouTube too, a Discord link in one press, and Send to phone with one QR code.', ar: 'شارك في يوتيوب أيضًا، ورابط ديسكورد بضغطة، وأرسل إلى جوالك برمز QR واحد.' },
      { en: 'A new look with theme colours of your own, and controller buttons as hotkeys.', ar: 'شكل جديد بألوان تختارها أنت، وأزرار يد التحكم كاختصارات.' },
    ],
  },
  requirements: {
    en: 'Windows 10 (version 2004 or newer) or Windows 11, 64-bit. A graphics card with a video encoder (NVIDIA, AMD or Intel) is recommended.',
    ar: 'ويندوز 10 (الإصدار 2004 أو أحدث) أو ويندوز 11، 64 بت. ويُفضّل كرت شاشة فيه مشفّر فيديو (NVIDIA أو AMD أو Intel).',
  },
  links: {
    github: repo,
    issues: `${repo}/issues`,
    discord: DISCORD_URL,
  },
};
