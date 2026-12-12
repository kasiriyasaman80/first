import { CaseStudy, MotionService, ProjectCategory, ShowreelChapter } from '../types/portfolio';

export const BRAND_NAME = 'استودیو موشن / نام شما';
export const CONTACT_EMAIL = 'hello@motionstudio.ir';

export const NAV_LINKS = [
  { id: 'works', label: 'آثار برگزیده', href: '#works' },
  { id: 'showreel', label: 'شورریل', href: '#showreel' },
  { id: 'about', label: 'درباره من', href: '#about' },
  { id: 'contact', label: 'تماس', href: '#contact' },
] as const;

export const MARQUEE_TAGS = [
  '[3D MOTION]',
  '[BRAND IDENTITY]',
  '[TITLE DESIGN]',
  '[UI LOTTIE]',
  '[AFTER EFFECTS]',
  '[CINEMA 4D]',
  '[BLENDER]',
  '[RIVE]',
] as const;

export const CATEGORIES: ProjectCategory[] = [
  'همه',
  'هویت حرکتی',
  'موشن ۳D',
  'تیتراژ',
  'موشن UI',
];

export const SHOWREEL_DURATION = 72; // seconds (01:12)

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-identity',
    indexFa: '۰۱',
    title: 'هویت بصری و ریتم برند',
    subtitle: 'Motion Systems & Kinetic Grids',
    startSec: 0,
    endSec: 18,
    sceneIndex: 0,
  },
  {
    id: 'ch-3d',
    indexFa: '۰۲',
    title: 'فرم، نور و فضای سه‌بعدی',
    subtitle: '3D Product & Spatial Sculpture',
    startSec: 18,
    endSec: 36,
    sceneIndex: 1,
  },
  {
    id: 'ch-titles',
    indexFa: '۰۳',
    title: 'تیتراژ و تایپوگرافی جنبشی',
    subtitle: 'Main Titles & Editorial Cuts',
    startSec: 36,
    endSec: 54,
    sceneIndex: 2,
  },
  {
    id: 'ch-ui',
    indexFa: '۰۴',
    title: 'میکروتعامل و موشن رابط کاربری',
    subtitle: 'Interactive UI & Rive Physics',
    startSec: 54,
    endSec: 72,
    sceneIndex: 3,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ava-nava-identity',
    sceneId: 'sonic-identity',
    title: 'سیستم هویت حرکتی «آوا نوا»',
    englishSubtitle: 'Ava Nava Sonic Brand System',
    client: 'پلتفرم صوتی آوا نوا',
    category: 'هویت حرکتی',
    yearFa: '۱۴۰۴',
    yearEn: '2025',
    duration: '01:18',
    fps: '60 FPS',
    role: 'کارگردان حرکت و طراح سیستم برند',
    layoutSpan: 'wide',
    summary:
      'طراحی زبان حرکتی واکنش‌گرا بر پایه امواج هارمونیک و گرید مدولار برای بازطراحی کامل یک پلتفرم استریم موسیقی و پادکست.',
    concept:
      'هدف اصلی، تبدیل «صدا» به یک امضای بصری قابل تشخیص در کسری از ثانیه بود. با استفاده از دایره‌های متحدالمرکز و نوسانگرهای خطی، یک سیستم قوانین حرکتی (Motion Guidelines) تدوین شد که در اپلیکیشن، تیزرهای شهری و انیمیشن لوگو به‌صورت یکپارچه اجرا می‌شود.',
    challenge:
      'ایجاد تعادل میان پویایی موسیقایی و خوانایی دقیق در اندازه‌های کوچک موبایل، به‌طوری‌که حرکت هیچ‌گاه مزاحم محتوا نشود و در ۶۰ فریم بر ثانیه سبک باقی بماند.',
    deliverables: [
      'دفترچه راهنمای حرکت برند (Motion Guidelines)',
      'انیمیشن لوگوی اصلی و نسخه‌های کوتاه شبکه‌های اجتماعی',
      'پکیج ۳۲ المان حرکتی مدولار برای تیم محصول',
    ],
    softwareStack: ['After Effects', 'Illustrator', 'Rive', 'Figma'],
    styleframes: [
      {
        id: 'ava-sf-1',
        frameIndex: 0,
        timecode: '00:00:08:14',
        label: 'استایل‌فریم ۰۱ — طنین اولیه',
        caption: 'تراکم حلقه‌های صوتی و کالیبراسیون شبکه هندسی در لحظه ورود لوگو.',
      },
      {
        id: 'ava-sf-2',
        frameIndex: 1,
        timecode: '00:00:34:06',
        label: 'استایل‌فریم ۰۲ — ریتم و تقارن',
        caption: 'گذار موجی بین دو گره تایپوگرافی با کنتراست حداکثری نور و تیرگی.',
      },
      {
        id: 'ava-sf-3',
        frameIndex: 2,
        timecode: '00:01:02:19',
        label: 'استایل‌فریم ۰۳ — قفل پایانی برند',
        caption: 'تثبیت نشانواره با کشش زمانی نرم (Ease Out Expo) و سکون پایانی.',
      },
    ],
  },
  {
    id: 'proton-x-3d',
    sceneId: 'spatial-3d',
    title: 'فیلم معرفی سه‌بعدی «پروتون ایکس»',
    englishSubtitle: 'Proton X Spatial Product Film',
    client: 'آزمایشگاه سخت‌افزار پروتون',
    category: 'موشن ۳D',
    yearFa: '۱۴۰۴',
    yearEn: '2025',
    duration: '00:54',
    fps: '30 FPS',
    role: 'طراح سه‌بعدی، نورپردازی و کامپوزیت',
    layoutSpan: 'tall',
    summary:
      'ساخت فیلم معرفی محصول برای یک هدفون استودیویی مینیمال با تمرکز بر سطوح فلزی، نورهای لبه‌ای و چرخش‌های معماری.',
    concept:
      'به‌جای نمایش کلاسیک محصول، ساختار آکوستیک دستگاه به هندسه‌های چرخان و شبکه‌های مداری ترجمه شد تا حس مهندسی دقیق و شفافیت صدا را به مخاطب منتقل کند.',
    challenge:
      'هماهنگ‌سازی ریتم تدوین با ضرب‌آهنگ طراحی صدا و حفظ بافت مات و ظریف در گذارهای سریع دوربین.',
    deliverables: [
      'فیلم اصلی معرفی محصول در کیفیت 4K',
      '۶ حلقه کوتاه نمایشی برای صفحه فرود وب‌سایت',
      'استایل‌فریم‌های چاپی و دیجیتال کمپین لانچ',
    ],
    softwareStack: ['Cinema 4D', 'Redshift', 'Blender', 'After Effects'],
    styleframes: [
      {
        id: 'px-sf-1',
        frameIndex: 0,
        timecode: '00:00:05:11',
        label: 'استایل‌فریم ۰۱ — کالبد وایرفریم',
        caption: 'شکل‌گیری شبکه هندسی قطعه مرکزی از میان خطوط مرجع فنی.',
      },
      {
        id: 'px-sf-2',
        frameIndex: 1,
        timecode: '00:00:24:18',
        label: 'استایل‌فریم ۰۲ — مدار آکوستیک',
        caption: 'نورپردازی کناری روی محور چرخش و ذرات همگام با فرکانس باس.',
      },
      {
        id: 'px-sf-3',
        frameIndex: 2,
        timecode: '00:00:46:02',
        label: 'استایل‌فریم ۰۳ — نمای نهایی محصول',
        caption: 'ترکیب‌بندی متقارن با فضای منفی حساب‌شده برای نمایش شعار کمپین.',
      },
    ],
  },
  {
    id: 'mowj-festival-titles',
    sceneId: 'festival-titles',
    title: 'تیتراژ رسمی جشنواره «سینمای موج»',
    englishSubtitle: 'Mowj Film Festival Main Titles',
    client: 'دبیرخانه جشنواره سینمای مستقل موج',
    category: 'تیتراژ',
    yearFa: '۱۴۰۳',
    yearEn: '2024',
    duration: '01:30',
    fps: '24 FPS',
    role: 'کارگردان تیتراژ و تایپوگرافی جنبشی',
    layoutSpan: 'tall',
    summary:
      'تیتراژ آغازین جشنواره فیلم با الهام از بافت نوار ۳۵ میلی‌متری، برش‌های ادیتوریال و حرکت خطوط نوری در تاریکی سالن سینما.',
    concept:
      'استفاده از تکنیک اسلیت‌اسکن (Slit-Scan) و کادربندی گیت فیلم، همراه با مکث‌های سنجیده برای ایجاد تنش بصری پیش از آغاز اکران هر فیلم.',
    challenge:
      'طراحی سیستمی که نام بیش از ۴۰ فیلم‌ساز و عنوان بخش را با ریتم واحد و بدون تکرار خسته‌کننده نمایش دهد.',
    deliverables: [
      'تیتراژ ۹۰ ثانیه‌ای سالن سینما (DCP 24fps)',
      'بسته گرافیک محیطی و نمایشگرهای لابی جشنواره',
      'قالب‌های آماده معرفی نامزدها و برگزیدگان',
    ],
    softwareStack: ['After Effects', 'Cinema 4D', 'Premiere Pro', 'Photoshop'],
    styleframes: [
      {
        id: 'mw-sf-1',
        frameIndex: 0,
        timecode: '00:00:12:04',
        label: 'استایل‌فریم ۰۱ — گیت نور و کادر',
        caption: 'عبور پرتو خطی از قاب ۲.۳۹:۱ و آشکارسازی عنوان نخست.',
      },
      {
        id: 'mw-sf-2',
        frameIndex: 1,
        timecode: '00:00:48:21',
        label: 'استایل‌فریم ۰۲ — برش اسلیت‌اسکن',
        caption: 'لایه‌بندی عمودی فریم‌ها با ریتم ۲۴ فریم سینمایی.',
      },
      {
        id: 'mw-sf-3',
        frameIndex: 2,
        timecode: '00:01:19:10',
        label: 'استایل‌فریم ۰۳ — عنوان پایانی',
        caption: 'تایپوگرافی پرکنتراست با کالیبراسیون نقاط ثبت تصویر.',
      },
    ],
  },
  {
    id: 'neopay-ui-motion',
    sceneId: 'ui-micro',
    title: 'زبان تعاملی و موشن UI «نئوپِی»',
    englishSubtitle: 'NeoPay Interactive UI & Rive System',
    client: 'فین‌تک نئوپِی',
    category: 'موشن UI',
    yearFa: '۱۴۰۴',
    yearEn: '2025',
    duration: '00:48',
    fps: '60 FPS',
    role: 'طراح موشن رابط کاربری و پیاده‌سازی Rive',
    layoutSpan: 'wide',
    summary:
      'بازآفرینی تمام میکروتعامل‌ها، وضعیت‌های بارگذاری، انتقال کارت‌ها و بازخوردهای لمسی برای یک سوپراپلیکیشن مالی.',
    concept:
      'حرکت در محصولات مالی باید حس «اطمینان و سرعت» منتقل کند؛ بنابراین منحنی‌های فنری (Spring Physics) دقیق و کوتاه زیر ۲۰۰ میلی‌ثانیه جایگزین انیمیشن‌های نمایشی شدند.',
    challenge:
      'تحویل فایل‌های تعاملی کم‌حجم (زیر ۲۵ کیلوبایت) با ماشین حالت (State Machine) مستقیم برای تیم‌های iOS، Android و Web.',
    deliverables: [
      'کتابخانه ۲۴ انیمیشن تعاملی Rive و Lottie',
      'مشخصات فنی منحنی‌های زمان‌بندی برای توسعه‌دهندگان',
      'پروتوتایپ کامل جریان انتقال وجه و تایید هویت',
    ],
    softwareStack: ['Rive', 'Lottie', 'Figma', 'After Effects'],
    styleframes: [
      {
        id: 'np-sf-1',
        frameIndex: 0,
        timecode: '00:00:06:08',
        label: 'استایل‌فریم ۰۱ — منحنی فنری تعامل',
        caption: 'نمایش بصری منحنی Bezier و واکنش سریع کارت در لحظه لمس.',
      },
      {
        id: 'np-sf-2',
        frameIndex: 1,
        timecode: '00:00:21:15',
        label: 'استایل‌فریم ۰۲ — گذار وضعیت تایید',
        caption: 'تبدیل پیوسته مسیر وکتور از حالت پردازش به تایید نهایی تراکنش.',
      },
      {
        id: 'np-sf-3',
        frameIndex: 2,
        timecode: '00:00:39:04',
        label: 'استایل‌فریم ۰۳ — شبکه کارت‌های زنده',
        caption: 'چیدمان ریتمیک ماژول‌های داشبورد با پارالاکس کنترل‌شده.',
      },
    ],
  },
];

export const CORE_SERVICES: MotionService[] = [
  {
    numberFa: '۰۱',
    title: 'هویت حرکتی و سیستم برند',
    englishTag: 'Motion Identity',
    description:
      'تدوین قوانین حرکتی، انیمیشن لوگو و کیت‌های بصری یکپارچه که شخصیت برند شما را در تمام پلتفرم‌ها متمایز می‌کند.',
  },
  {
    numberFa: '۰۲',
    title: 'موشن سه‌بعدی و فیلم محصول',
    englishTag: '3D & Product Film',
    description:
      'ساخت ویدیوهای سینمایی معرفی محصول، نورپردازی استودیویی و شبیه‌سازی‌های دقیق برای کمپین‌های لانچ و برندینگ.',
  },
  {
    numberFa: '۰۳',
    title: 'تیتراژ و تایپوگرافی جنبشی',
    englishTag: 'Title Design',
    description:
      'طراحی تیتراژ فیلم، جشنواره و رویدادها با تسلط کامل بر تایپوگرافی فارسی و ریتم تدوین سینمایی.',
  },
  {
    numberFa: '۰۴',
    title: 'موشن رابط کاربری و تعامل',
    englishTag: 'UI Motion & Rive',
    description:
      'پیاده‌سازی میکروتعامل‌های فوق‌سبک با Lottie و Rive آماده ادغام مستقیم در اپلیکیشن‌های وب و موبایل.',
  },
];

export const TOOLS_STACK = [
  { name: 'After Effects', role: 'کامپوزیت و موشن ۲D' },
  { name: 'Cinema 4D', role: 'مدل‌سازی و انیمیشن ۳D' },
  { name: 'Blender', role: 'شبیه‌سازی و شیدر' },
  { name: 'Rive', role: 'موشن تعاملی و وب' },
  { name: 'Lottie', role: 'انیمیشن سبک محصول' },
  { name: 'Figma', role: 'سیستم طراحی و پروتوتایپ' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'Behance', href: 'https://www.behance.net', handle: '@motionstudio' },
  { label: 'Vimeo', href: 'https://vimeo.com', handle: 'vimeo.com/motion' },
  { label: 'Instagram', href: 'https://instagram.com', handle: '@motion.ir' },
  { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/motionstudio' },
] as const;
