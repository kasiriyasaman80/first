import { CapabilityPillar, CaseStudy } from '../types/portfolio';

export const BRAND_NAME = 'یاس';
export const PAGE_INTRO_BADGE = 'فضای آزمایش موشن‌گرافیک، طراحی وب و هوش مصنوعی';
export const GITHUB_URL = 'https://github.com/kasiriyasaman80';
export const GITHUB_REPO_URL = 'https://github.com/kasiriyasaman80/first';
export const GITHUB_HANDLE = 'github.com/kasiriyasaman80';

// جایگزینی ساده: هر زمان ایمیل کاری خودت را آماده کردی اینجا قرار بده
export const CONTACT_EMAIL_DISPLAY = 'ایمیل کاری (آماده جایگذاری)';
export const CONTACT_EMAIL_VALUE = 'hello@yas.studio';

export const NAV_LINKS = [
  { id: 'top', label: 'صفحه اصلی', href: '#top' },
  { id: 'works', label: 'کارهای تمرینی', href: '#works' },
  { id: 'about', label: 'درباره من', href: '#about' },
  { id: 'contact', label: 'تماس', href: '#contact' },
] as const;

export const MARQUEE_TAGS = [
  '[MOTION GRAPHICS]',
  '[AI WEB DESIGN]',
  '[KIDS AI EDUCATION]',
  '[LIQUID GLASS UI]',
  '[THUMBNAIL DESIGN]',
  '[WEBGL SHADERS]',
  '[COMPUTER ENGINEERING]',
  '[CONTINUOUS PRACTICE]',
] as const;

export const CONCEPT_PROJECTS: CaseStudy[] = [
  {
    id: 'ai-landing-concept',
    sceneId: 'ui-micro',
    visualType: 'landing-ui',
    badgeLabel: 'پروژه تمرینی / کانسپت',
    title: 'طراحی لندینگ‌پیج خلاقانه با AI',
    englishSubtitle: 'Interactive AI Landing Concept',
    client: 'آزمایشگاه تمرین وب',
    category: 'طراحی وب',
    yearFa: '۱۴۰۴',
    role: 'ایده، پرامپت‌مهندسی و طراحی رابط شیشه‌ای',
    summary:
      'تجربه‌پردازی در طراحی صفحات فرود مدرن با ابزارهای هوش مصنوعی، لایه‌های شفاف شیشه‌ای و واکنش مستقیم به حرکت موس.',
    concept:
      'ساختن یک ساختار منظم که بین زیبایی کارت‌های Liquid Glass، سرعت بارگذاری و خوانایی فونت فارسی تعادل ایجاد کند.',
    challenge:
      'تبدیل ایده‌های اولیه تولیدشده با هوش مصنوعی به یک رابط کاربری تمیز و قابل توسعه در کد واقعی.',
    deliverables: [
      'چیدمان واکنش‌گرا با افکت شیشه‌ای و نور Spotlight',
      'کامپوننت‌های ماژولار قابل استفاده مجدد',
      'بهینه‌سازی کنتراست تایپوگرافی فارسی RTL',
    ],
    softwareStack: ['AI Web Tools', 'React', 'Tailwind CSS', 'Figma'],
    styleframes: [
      {
        id: 'web-sf-1',
        frameIndex: 0,
        timecode: 'STATE 01',
        label: 'کارت شیشه‌ای پایه',
        caption: 'تعریف شفافیت کنترل‌شده و کادر ظریف برای خوانایی متون.',
      },
      {
        id: 'web-sf-2',
        frameIndex: 1,
        timecode: 'STATE 02',
        label: 'نورپردازی با حرکت موس',
        caption: 'فعال شدن گرادینت دایره‌ای روی لبه کارت هم‌زمان با حرکت نشانگر.',
      },
      {
        id: 'web-sf-3',
        frameIndex: 2,
        timecode: 'STATE 03',
        label: 'نمایش ساختار مدولار',
        caption: 'ترکیب کارت‌های شناور با چیدمان راست‌به‌چپ فارسی.',
      },
    ],
  },
  {
    id: 'motion-glass-reel',
    sceneId: 'spatial-3d',
    visualType: 'image',
    imageSrc: `${import.meta.env.BASE_URL}images/motion-concept.jpg`,
    badgeLabel: 'پروژه تمرینی / کانسپت',
    durationBadge: '00:24',
    title: 'خلق ویدیوهای موشن‌گرافیک',
    englishSubtitle: 'Kinetic Glass Motion Study',
    client: 'تمرین موشن و ۳D',
    category: 'موشن‌گرافیک',
    yearFa: '۱۴۰۴',
    role: 'کانسپت، کارگردانی حرکت و ریتم بصری',
    summary:
      'تمرین ترکیب فرم‌های شیشه‌ای رنگین‌کمانی، ریتم برش و حرکت نرم دوربین برای ساخت ویدیوهای موشن‌گرافیک چشم‌گیر.',
    concept:
      'آزمون‌وخطا روی نورپردازی سه‌بعدی و انیمیشن لایه‌ای با هدف رسیدن به زبان بصری شفاف و زنده.',
    challenge:
      'رسیدن به نرمی حرکت و هماهنگی رنگ‌ها به‌طوری‌که بیننده بدون شلوغی، ریتم اثر را دنبال کند.',
    deliverables: [
      'کاور و رندر ۳D با فرم‌های شیشه‌ای درهم‌تنیده',
      'سناریوی حرکتی کوتاه ۲۴ ثانیه‌ای',
      'استایل‌فریم‌های تمرینی نور و رنگ',
    ],
    softwareStack: ['Motion Graphics', 'Remotion', 'AI Video Tools', 'After Effects'],
    styleframes: [
      {
        id: 'mot-sf-1',
        frameIndex: 0,
        timecode: '00:00:04:12',
        label: 'فریم ۰۱ — فرم اولیه',
        caption: 'شکل‌گیری حلقه‌های شیشه‌ای در فضای تیره با نور لبه‌ای ملایم.',
      },
      {
        id: 'mot-sf-2',
        frameIndex: 1,
        timecode: '00:00:12:18',
        label: 'فریم ۰۲ — اوج چرخش',
        caption: 'انعکاس رنگین‌کمانی روی منحنی‌ها در اوج سرعت انیمیشن.',
      },
      {
        id: 'mot-sf-3',
        frameIndex: 2,
        timecode: '00:00:21:05',
        label: 'فریم ۰۳ — فریم پایانی',
        caption: 'سکون نرم دوربین و آماده شدن کادر برای عنوان پروژه.',
      },
    ],
  },
  {
    id: 'kids-ai-slides',
    sceneId: 'sonic-identity',
    visualType: 'image',
    imageSrc: `${import.meta.env.BASE_URL}images/kids-ai-concept.jpg`,
    badgeLabel: 'آموزش و محتوا',
    title: 'اسلایدهای جذاب آموزش AI به بچه‌ها',
    englishSubtitle: 'Kids AI Foundations Visual Deck',
    client: 'کلاس‌های پاره‌وقت آموزش هوش مصنوعی',
    category: 'آموزش AI',
    yearFa: '۱۴۰۴',
    role: 'طراح محتوای آموزشی و مدرس مبانی AI',
    summary:
      'طراحی اسلایدها و کاراکترهای دوست‌داشتنی برای ساده‌سازی مفاهیم هوش مصنوعی در کلاس‌های کودکان و نوجوانان.',
    concept:
      'تبدیل مفاهیم فنی مثل الگوریتم، پرامپت و یادگیری ماشین به داستان‌های تصویری ساده تا بچه‌ها با کنجکاوی یاد بگیرند.',
    challenge:
      'پرهیز از متن‌های خشک و حفظ تعادل بین جذابیت بصری و دقت علمی برای سنین پایین.',
    deliverables: [
      'مجموعه اسلایدهای مصور و داستان‌گو',
      'مثال‌های تعاملی پرامپت‌نویسی برای کلاس',
      'تمرین‌های خلاقانه ساخت تصویر و ایده',
    ],
    softwareStack: ['AI Illustration', 'Presentation Design', 'Prompting', 'Teaching'],
    styleframes: [
      {
        id: 'kid-sf-1',
        frameIndex: 0,
        timecode: 'SLIDE 01',
        label: 'آشنایی با دوست هوشمند',
        caption: 'معرفی هوش مصنوعی با زبان تصویری و کاراکتر ساده.',
      },
      {
        id: 'kid-sf-2',
        frameIndex: 1,
        timecode: 'SLIDE 02',
        label: 'پرامپت چطور کار می‌کند؟',
        caption: 'مثال بصری تبدیل یک ایده کودکانه به تصویر.',
      },
      {
        id: 'kid-sf-3',
        frameIndex: 2,
        timecode: 'SLIDE 03',
        label: 'پروژه کلاسی بچه‌ها',
        caption: 'تمرین عملی ساخت مینی‌ایده با نظارت مدرس.',
      },
    ],
  },
  {
    id: 'thumbnail-lab-concept',
    sceneId: 'festival-titles',
    visualType: 'thumbnail-ui',
    badgeLabel: 'پروژه تمرینی / کانسپت',
    title: 'طراحی تامنیل و کاورهای خلاقانه',
    englishSubtitle: 'Thumbnail & Framing Practice Lab',
    client: 'آزمایشگاه تمرین ترکیب‌بندی',
    category: 'تامنیل',
    yearFa: '۱۴۰۴',
    role: 'طراح ترکیب‌بندی و تایپوگرافی کاور',
    summary:
      'تمرین پیوسته ساخت تامنیل‌ها و کاورهای ویدیویی با کنتراست بالا، تیتر خوانا و قاب‌بندی شیشه‌ای پویا.',
    concept:
      'هر کاور آزمایشی برای من فرصتی است تا ترکیب رنگ، عمق لایه‌ها و فونت ایران‌یکان را بهتر بشناسم و نتیجه بهتری بسازم.',
    challenge:
      'جذب نگاه بیننده در اندازه کوچک موبایل بدون شلوغ کردن تصویر یا افت خوانایی.',
    deliverables: [
      'قالب‌های تمرینی تامنیل ۱۶:۹',
      'ترکیب‌بندی تایپوگرافی فارسی درشت',
      'آزمایش کنتراست نوری روی زمینه تیره',
    ],
    softwareStack: ['Graphic Composition', 'IRANYekan Type', 'AI Image Tools', 'Figma'],
    styleframes: [
      {
        id: 'th-sf-1',
        frameIndex: 0,
        timecode: 'FRAME A',
        label: 'چیدمان زاویه‌دار',
        caption: 'ایجاد کشش بصری با قاب‌های شیشه‌ای مورب.',
      },
      {
        id: 'th-sf-2',
        frameIndex: 1,
        timecode: 'FRAME B',
        label: 'تمرکز روی تیتر',
        caption: 'برجسته‌سازی کلمات کلیدی فارسی با کنتراست نوری.',
      },
      {
        id: 'th-sf-3',
        frameIndex: 2,
        timecode: 'FRAME C',
        label: 'تعادل فضای منفی',
        caption: 'حفظ خلوتی اطراف سوژه برای دیده‌شدن سریع.',
      },
    ],
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    numberFa: '۰۱',
    title: 'موشن‌گرافیک و ریتم بصری',
    englishTag: 'Motion Graphics',
    description:
      'خلق ویدیوها و لوپ‌های حرکتی با ترکیب کنجکاوی مهندسی، ریتم نرم و جلوه‌های شفاف شیشه‌ای.',
  },
  {
    numberFa: '۰۲',
    title: 'طراحی سایت با ابزارهای AI',
    englishTag: 'AI-Assisted Web',
    description:
      'ساخت سریع وب‌سایت‌ها و صفحات فرود تعاملی با کمک ابزارهای هوش مصنوعی و کدنویسی مدرن.',
  },
  {
    numberFa: '۰۳',
    title: 'تدریس مبانی هوش مصنوعی به بچه‌ها',
    englishTag: 'Kids AI Teaching',
    description:
      'آموزش پاره‌وقت مبانی AI و ابزارهای خلاقانه به کودکان و نوجوانان با اسلایدهای تصویری جذاب.',
  },
];

export const LEARNING_HIGHLIGHTS = [
  { label: 'رشته تحصیلی', value: 'مهندسی کامپیوتر' },
  { label: 'مسیر فعلی', value: 'تمرین مداوم وب و موشن' },
  { label: 'تدریس', value: 'کلاس‌های مبانی AI بچه‌ها' },
  { label: 'در حال تقویت', value: 'مکالمه زبان انگلیسی' },
] as const;
