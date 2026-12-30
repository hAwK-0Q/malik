import mrLogo from '../assets/portfolio/mr_logo.jpg';
import heroBackdrop from '../assets/portfolio/hero_backdrop.jpg';
import maDark from '../assets/portfolio/ma_dark.jpg';
import maGlass from '../assets/portfolio/ma_glass.jpg';
import maStone from '../assets/portfolio/ma_stone.jpg';
import lfaaBoard from '../assets/portfolio/lfaa_board.jpg';
import lfaaGroceries from '../assets/portfolio/lfaa_groceries.jpg';
import lfaaStayHome from '../assets/portfolio/lfaa_stay_home.jpg';
import lfaaOnTheWay from '../assets/portfolio/lfaa_on_the_way.jpg';
import lfaaOffers from '../assets/portfolio/lfaa_offers.jpg';
import lfaaAllInOne from '../assets/portfolio/lfaa_all_in_one.jpg';
import soloDonuts from '../assets/portfolio/solo_donuts.jpg';
import kinza100 from '../assets/portfolio/kinza_100.jpg';
import kinzaFalcon from '../assets/portfolio/kinza_falcon.jpg';
import kinzaWave from '../assets/portfolio/kinza_wave.jpg';
import kinzaDesert from '../assets/portfolio/kinza_desert.jpg';
import kinzaGlasses from '../assets/portfolio/kinza_glasses.jpg';
import kinzaExceeds from '../assets/portfolio/kinza_exceeds.jpg';
import saMatchaThree from '../assets/portfolio/sa_matcha_three.jpg';
import saMatchaLevel from '../assets/portfolio/sa_matcha_level.jpg';
import saMatchaMix from '../assets/portfolio/sa_matcha_mix.jpg';
import saMatchaTake from '../assets/portfolio/sa_matcha_take.jpg';
import plumaThree from '../assets/portfolio/pluma_three.jpg';
import plumaNew from '../assets/portfolio/pluma_new.jpg';
import nabdh5g from '../assets/portfolio/nabdh_5g.jpg';
import dukkaIdeas from '../assets/portfolio/dukka_ideas.jpg';
import dukkaLogos from '../assets/portfolio/dukka_logos.jpg';
import kingsCup from '../assets/portfolio/kings_cup.jpg';

export type AppPage = 'home' | 'about' | 'gallery';

export type ProjectFilterKey = 'all' | 'identity' | 'social' | 'posters' | 'logos';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterKey: Exclude<ProjectFilterKey, 'all'>;
  client: string;
  year: string;
  description: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  surfaceClass: string;
  borderClass: string;
  textClass: string;
  numberClass: string;
  alignClass: string;
}

export interface SkillItem {
  label: string;
  filterKey: ProjectFilterKey;
  offset: { x: number; y: number; r: number };
}

export const BRAND_ASSETS = {
  logo: mrLogo,
  heroBackdrop,
  brandIdentityBoard: lfaaBoard,
  aboutCharacter: mrLogo,
  aboutLogoShowcase: mrLogo,
};

export const CONTACT_INFO = {
  whatsappDisplay: '966537737152',
  whatsappUrl: 'https://wa.me/966537737152',
  instagramHandle: '@studio_malikgd',
  instagramLabel: 'Insta / studio_malikgd',
  instagramUrl: 'https://instagram.com/studio_malikgd',
  xLabel: 'X / studio_malikgd',
  xUrl: 'https://x.com/studio_malikgd',
  tiktokLabel: 'TikTok / malik.gd1',
  tiktokUrl: 'https://tiktok.com/@malik.gd1',
  locationFull: 'المدينة المنورة، المملكة العربية السعودية',
  locationShort: 'المدينة المنورة، السعودية',
};

export const HERO_THUMBNAIL_PROJECTS: ProjectItem[] = [
  {
    id: 'malik-ma-dark',
    title: 'شعار مالك MA — النسخة الداكنة',
    category: 'تصميم الشعارات ثلاثية الأبعاد',
    filterKey: 'logos',
    client: 'مالك (MR Studio)',
    year: '2026',
    description:
      'استكشاف ثلاثي الأبعاد لشعار مالك MA بخامات داكنة وإضاءة ناعمة تعكس هوية الاستوديو.',
    image: maDark,
    alt: 'شعار مالك MA ثلاثي الأبعاد — النسخة الداكنة',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'malik-ma-glass',
    title: 'شعار مالك MA — الزجاج والمعدن',
    category: 'تصميم الشعارات ثلاثية الأبعاد',
    filterKey: 'logos',
    client: 'مالك (MR Studio)',
    year: '2026',
    description:
      'تجسيد زجاجي ومعدني لشعار مالك MA مع انعكاسات ضوئية دقيقة وتباين عالٍ يبرز التفاصيل الهندسية.',
    image: maGlass,
    alt: 'شعار مالك MA ثلاثي الأبعاد — النسخة الزجاجية والمعدنية',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'malik-ma-stone',
    title: 'شعار مالك MA — خامة الحجر',
    category: 'تصميم الشعارات ثلاثية الأبعاد',
    filterKey: 'logos',
    client: 'مالك (MR Studio)',
    year: '2026',
    description:
      'عرض لشعار مالك MA على خلفية حجرية طبيعية لإظهار العمق الملمسي وتكامل الشعار مع الإضاءة الموجهة.',
    image: maStone,
    alt: 'شعار مالك MA ثلاثي الأبعاد — على خلفية حجرية',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'malik-mr-3d',
    title: 'شعار مالك MR — ثلاثي الأبعاد',
    category: 'تصميم الشعارات ثلاثية الأبعاد',
    filterKey: 'logos',
    client: 'مالك (MR Studio)',
    year: '2026',
    description:
      'الهوية الرسمية لاستوديو مالك (MR) باللون البنفسجي والأبيض ثلاثي الأبعاد على خلفية داكنة.',
    image: mrLogo,
    alt: 'شعار مالك MR ثلاثي الأبعاد باللون البنفسجي والأبيض',
    aspectClass: 'aspect-square',
  },
];

export const FEATURED_CAROUSEL_PROJECTS: ProjectItem[] = [
  {
    id: 'lfaa-groceries',
    title: 'حملة مقاضيك على بابك (LFAA)',
    category: 'تصميم إعلانات السوشيال ميديا',
    filterKey: 'social',
    client: 'تطبيق لفّة (LFAA)',
    year: '2026',
    description:
      'تصميم إعلاني لحملة مقاضيك على بابك لصالح تطبيق لفّة، يبرز سرعة التوصيل وتنظيم المنتجات بأسلوب بصري جذاب ومباشر.',
    image: lfaaGroceries,
    alt: 'تصميم إعلان مقاضيك على بابك — تطبيق لفّة LFAA',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'lfaa-stay-home',
    title: 'حملة خلّك مكانك (LFAA)',
    category: 'تصميم الهوية البصرية',
    filterKey: 'identity',
    client: 'تطبيق لفّة (LFAA)',
    year: '2026',
    description:
      'إعلان يبرز سهولة الطلب من الجوال عبر واجهة التطبيق مع مشهد واقعي وهوية لونية متكاملة.',
    image: lfaaStayHome,
    alt: 'تصميم إعلان خلّك مكانك — تطبيق لفّة LFAA',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'lfaa-on-the-way',
    title: 'طلبك بالطريق (LFAA)',
    category: 'تصميم إعلانات السوشيال ميديا',
    filterKey: 'social',
    client: 'تطبيق لفّة (LFAA)',
    year: '2026',
    description:
      'محتوى إعلاني موجه لمنصات السوشيال ميديا بتكوين بصري ليلي يوقف التمرير ويعكس سرعة التوصيل.',
    image: lfaaOnTheWay,
    alt: 'تصميم إعلان طلبك بالطريق — تطبيق لفّة LFAA',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'lfaa-offers',
    title: 'عروض لفّة (LFAA)',
    category: 'تصاميم ثلاثية الأبعاد وإعلانات',
    filterKey: 'social',
    client: 'تطبيق لفّة (LFAA)',
    year: '2026',
    description:
      'إخراج بصري ثلاثي الأبعاد لإعلان زورنا وشوف عروضنا لتطبيق لفّة داخل المتجر.',
    image: lfaaOffers,
    alt: 'تصميم ثلاثي الأبعاد لإعلان زورنا وشوف عروضنا — تطبيق لفّة LFAA',
    aspectClass: 'aspect-[4/5]',
  },
];

export const BRAND_BOARD_PROJECT: ProjectItem = {
  id: 'lfaa-brand-board',
  title: 'لوحة نظام الهوية البصرية — لفّة (LFAA)',
  category: 'تصميم الهوية البصرية',
  filterKey: 'identity',
  client: 'تطبيق لفّة (LFAA)',
  year: '2026',
  description:
    'لوحة عرض متكاملة توضح نظام الهوية البصرية لتطبيق لفّة: الشعار، الألوان، الخطوط، والتطبيقات الرقمية والمطبوعة.',
  image: lfaaBoard,
  alt: 'لوحة نظام الهوية البصرية لتطبيق لفّة LFAA',
  aspectClass: 'aspect-video',
};

export const ALL_GALLERY_PROJECTS: ProjectItem[] = [
  {
    id: 'solo-donuts',
    title: 'حملة لكافيه SOLO',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'SOLO Donuts',
    year: '2026',
    description:
      'شبكة من 9 تصاميم سوشيال ميديا حيوية لكافيه SOLO Donuts تجمع بين التصوير الإبداعي والألوان الدافئة.',
    image: soloDonuts,
    alt: 'حملة سوشيال ميديا لكافيه SOLO Donuts',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-100',
    title: 'كينزا — انتعاش 100%',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'إعلان سوشيال ميديا لمشروب كينزا كولا بقطرات باردة ومؤشر انتعاش نيون وإضاءة زرقاء.',
    image: kinza100,
    alt: 'إعلان كينزا كولا انتعاش 100%',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-falcon',
    title: 'كينزا — شامخ في مكانه',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'بوستر إعلاني يدمج هوية كينزا مع الصقر وبيئة العلا الصحراوية.',
    image: kinzaFalcon,
    alt: 'إعلان كينزا شامخ في مكانه',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-wave',
    title: 'كينزا — موج الانتعاش',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'حملة سوشيال ميديا صيفية لمشروب كينزا كولا بأجواء بحرية مشرقة.',
    image: kinzaWave,
    alt: 'إعلان كينزا موج الانتعاش',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-desert',
    title: 'كينزا — حرّ الصحراء',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'إعلان إبداعي يجمع عبوة كينزا المثلجة في أجواء العلا الصحراوية.',
    image: kinzaDesert,
    alt: 'إعلان كينزا حرّ الصحراء',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-glasses',
    title: 'كينزا — كل نظرة انتعاش',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'إعلان سوشيال ميديا يبرز انعكاس عبوة كينزا المثلجة داخل النظارة الشمسية.',
    image: kinzaGlasses,
    alt: 'إعلان كينزا كل نظرة انتعاش',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kinza-exceeds',
    title: 'كينزا — انتعاش يفوق التوقعات',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'Kinza Cola',
    year: '2026',
    description:
      'لقطة مقربة لعبوة كينزا المبردة مع تيبوغرافي رأسي وتدرجات زرقاء.',
    image: kinzaExceeds,
    alt: 'إعلان كينزا انتعاش يفوق التوقعات',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sa-matcha-three',
    title: 'SA ماتشا — ثلاث على التوالي',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'SA Matcha',
    year: '2026',
    description:
      'بوستر إعلاني ثلاثي الأبعاد لماكينة حظ وردية وعبوات الماتشا.',
    image: saMatchaThree,
    alt: 'إعلان SA ماتشا ثلاث على التوالي',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sa-matcha-level',
    title: 'SA ماتشا — مستوى النكهة',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'SA Matcha',
    year: '2026',
    description:
      'مؤشر تدرج النكهة فوق عبوة الماتشا والفراولة بطابع ريترو عصري.',
    image: saMatchaLevel,
    alt: 'إعلان SA ماتشا مستوى النكهة',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sa-matcha-mix',
    title: 'SA ماتشا — تشكيلة تفتح النفس',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'SA Matcha',
    year: '2026',
    description:
      'موزع حلوى وردي يجمع الفراولة الطازجة وعبوات الماتشا بإخراج إعلاني.',
    image: saMatchaMix,
    alt: 'إعلان SA ماتشا تشكيلة تفتح النفس',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sa-matcha-take',
    title: 'SA ماتشا — خذيها معك',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'SA Matcha',
    year: '2026',
    description:
      'إعلان لايف ستايل يجمع عبوة الماتشا بألوان باستيل عصرية جذابة.',
    image: saMatchaTake,
    alt: 'إعلان SA ماتشا خذيها معك',
    aspectClass: 'aspect-[4/5]',
  },
  ...FEATURED_CAROUSEL_PROJECTS,
  {
    id: 'lfaa-all-in-one',
    title: 'لفّة (LFAA) — كل شيء في لفّة',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'تطبيق لفّة (LFAA)',
    year: '2026',
    description:
      'عرض ثلاثي الأبعاد لواجهة التطبيق محاطاً بالمقاضي والمنتجات الطازجة.',
    image: lfaaAllInOne,
    alt: 'إعلان لفّة كل شيء في لفّة',
    aspectClass: 'aspect-[4/5]',
  },
  BRAND_BOARD_PROJECT,
  {
    id: 'pluma-three',
    title: 'بلوما (PLUMA) — واحد لك واثنين لأحبابك',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'PLUMA',
    year: '2026',
    description:
      'بوستر إعلاني لمشروبات بلوما المثلجة بألوان صفراء دافئة وتكوين ثلاثي.',
    image: plumaThree,
    alt: 'إعلان بلوما واحد لك واثنين لأحبابك',
    aspectClass: 'aspect-square',
  },
  {
    id: 'pluma-new',
    title: 'بلوما (PLUMA) — جديدنا على أصوله',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'PLUMA',
    year: '2026',
    description:
      'إعلان إطلاق مشروب بلوما الجديد بإضاءة عنابية داكنة وخامات رخامية.',
    image: plumaNew,
    alt: 'إعلان بلوما جديدنا على أصوله',
    aspectClass: 'aspect-square',
  },
  {
    id: 'nabdh-5g',
    title: 'نبض — حملة السوشيال ميديا 5G',
    category: 'تصاميم السوشيال ميديا',
    filterKey: 'social',
    client: 'نبض (Nabdh)',
    year: '2026',
    description:
      'شبكة من 9 تصاميم ثلاثية الأبعاد لحملة اتصالات نبض وخدمات 5G.',
    image: nabdh5g,
    alt: 'حملة نبض 5G للسوشيال ميديا',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'dukka-ideas',
    title: 'أفكار — دكّة (Dukka)',
    category: 'البوسترات',
    filterKey: 'posters',
    client: 'Dukka',
    year: '2026',
    description:
      'بوستر إبداعي يربط توليد الأفكار بمنصات التواصل بأسلوب سريالي.',
    image: dukkaIdeas,
    alt: 'بوستر أفكار لعلامة دكّة',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'dukka-logos',
    title: 'بوست انستا — شعارات قبل vs بعد',
    category: 'البوسترات',
    filterKey: 'posters',
    client: 'Dukka',
    year: '2026',
    description:
      'بوست إنستغرام إبداعي ثلاثي الأبعاد حول تطوير الشعارات لعلامة دكّة.',
    image: dukkaLogos,
    alt: 'بوست شعارات قبل وبعد لعلامة دكّة',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'kings-cup-match',
    title: 'المباراة القادمة — كأس الملك (دور الـ 16)',
    category: 'البوسترات',
    filterKey: 'posters',
    client: 'بوستر رياضي',
    year: '2026',
    description:
      'بوستر رياضي لمواجهة الأهلي والعلا في كأس خادم الحرمين الشريفين.',
    image: kingsCup,
    alt: 'بوستر المباراة القادمة دور الـ 16 كأس الملك',
    aspectClass: 'aspect-[4/5]',
  },
  ...HERO_THUMBNAIL_PROJECTS,
];

export const GALLERY_FILTERS: { key: ProjectFilterKey; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'identity', label: 'الهوية البصرية' },
  { key: 'social', label: 'السوشيال ميديا' },
  { key: 'posters', label: 'البوسترات' },
  { key: 'logos', label: 'شعارات 3D' },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'الهوية البصرية',
    description: 'بناء هويات بصرية متكاملة وجريئة تمنح علامتك حضوراً فورياً ومختلفاً.',
    surfaceClass: 'bg-surface-light',
    borderClass: 'border-purple',
    textClass: 'text-on-surface-light',
    numberClass: 'text-purple',
    alignClass: 'md:w-1/2 md:self-start',
  },
  {
    number: '02',
    title: 'تصميم المطبوعات',
    description: 'تصميم الكتيبات، البروشورات، العبوات، وكافة المواد المطبوعة بدقة جاهزة للإنتاج.',
    surfaceClass: 'bg-surface-light-container',
    borderClass: 'border-primary-mid',
    textClass: 'text-on-surface-light-container',
    numberClass: 'text-on-surface-light-container',
    alignClass: 'md:w-1/2 md:self-end',
  },
  {
    number: '03',
    title: 'تصاميم السوشيال ميديا',
    description: 'محتوى بصري خاطف للأنظار يوقف التمرير ويرفع التفاعل عبر المنصات.',
    surfaceClass: 'bg-surface-light',
    borderClass: 'border-purple',
    textClass: 'text-on-surface-light',
    numberClass: 'text-purple',
    alignClass: 'md:w-1/2 md:self-start',
  },
  {
    number: '04',
    title: 'واجهات المتاجر',
    description: 'تصميم واجهات متاجر إلكترونية عصرية وتجارب تسوق واضحة ترفع المبيعات.',
    surfaceClass: 'bg-surface-light-container',
    borderClass: 'border-primary-deep',
    textClass: 'text-on-surface-light-container',
    numberClass: 'text-on-surface-light-container',
    alignClass: 'md:w-1/2 md:self-end',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  { label: 'هوية بصرية', filterKey: 'identity', offset: { x: 48, y: -36, r: -8 } },
  { label: 'تصميم الشعارات', filterKey: 'logos', offset: { x: -32, y: -48, r: 6 } },
  { label: 'تصميم المطبوعات', filterKey: 'identity', offset: { x: 54, y: 24, r: 9 } },
  { label: 'إعلانات سوشيال', filterKey: 'social', offset: { x: -44, y: 32, r: -7 } },
  { label: 'واجهات المتاجر', filterKey: 'all', offset: { x: 28, y: 44, r: 5 } },
  { label: 'تغليف المنتجات', filterKey: 'identity', offset: { x: -50, y: -20, r: -9 } },
  { label: 'بروشورات وكتيبات', filterKey: 'identity', offset: { x: 40, y: -28, r: 7 } },
  { label: 'بوسترات إعلانية', filterKey: 'posters', offset: { x: -24, y: 40, r: -5 } },
  { label: 'دليل الهوية', filterKey: 'identity', offset: { x: 36, y: 30, r: 8 } },
  { label: 'حملات تسويقية', filterKey: 'social', offset: { x: -46, y: -32, r: -6 } },
  { label: 'بنرات المتاجر', filterKey: 'social', offset: { x: 22, y: -42, r: 4 } },
  { label: 'إخراج المنتجات', filterKey: 'logos', offset: { x: -30, y: 28, r: -8 } },
];

export const ABOUT_STATS = [
  { value: '+6', label: 'سنوات خبرة في التصميم', tabular: true },
  { value: '+45', label: 'مشروع وهوية منجزة', tabular: true },
  { value: 'المدينة المنورة', label: 'متاح عالمياً وعن بُعد', tabular: false },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'التصور وبناء الهوية',
    description: 'دراسة نشاط العلامة والجمهور المستهدف لوضع توجه بصري واضح يميّزها في السوق.',
  },
  {
    number: '02',
    title: 'التصميم والتطبيق',
    description: 'تنفيذ الهوية البصرية والمطبوعات ومحتوى السوشيال ميديا وواجهات المتاجر بأدق التفاصيل.',
  },
  {
    number: '03',
    title: 'المراجعة والتسليم',
    description: 'تسليم ملفات جاهزة للطباعة والنشر الرقمي وإطلاق المتجر بأعلى معايير الدقة والجودة.',
  },
];

export const STUDIO_TOOLS = ['Adobe Photoshop', 'Adobe Illustrator'];
