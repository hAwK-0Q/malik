import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Monitor,
} from 'lucide-react';
import {
  ALL_GALLERY_PROJECTS,
  AppPage,
  BRAND_ASSETS,
  BRAND_BOARD_PROJECT,
  FEATURED_CAROUSEL_PROJECTS,
  HERO_THUMBNAIL_PROJECTS,
  ProjectFilterKey,
  ProjectItem,
  SERVICES_LIST,
  SKILLS_LIST,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { Footer } from './Footer';

interface HomePageProps {
  onNavigate: (page: AppPage, sectionId?: string, filter?: ProjectFilterKey) => void;
  onOpenProject: (project: ProjectItem, collection?: ProjectItem[]) => void;
}

export function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const [activeIdx, setActiveIdx] = useState(1);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const heroStripRef = useRef<HTMLDivElement>(null);
  const workSectionRef = useRef<HTMLElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const skillsSectionRef = useRef<HTMLElement>(null);
  const ribbonRefs = useRef<(SVGPathElement | null)[]>([]);
  const skillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastScrollGalleryIdx = useRef<number>(1);

  const activeProject = FEATURED_CAROUSEL_PROJECTS[activeIdx];

  const handleGalleryStep = (nextIdx: number) => {
    const wrapped =
      (nextIdx + FEATURED_CAROUSEL_PROJECTS.length) %
      FEATURED_CAROUSEL_PROJECTS.length;
    setActiveIdx(wrapped);
    lastScrollGalleryIdx.current = wrapped;
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const lengths = ribbonRefs.current.map((pathEl) => {
      if (!pathEl) return 1600;
      const len = pathEl.getTotalLength ? pathEl.getTotalLength() : 1600;
      pathEl.style.strokeDasharray = `${len}`;
      if (prefersReduced) {
        pathEl.style.strokeDashoffset = '0';
      }
      return len;
    });

    if (prefersReduced) return;

    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      const vh = window.innerHeight || 900;

      // 1. Hero floating strip parallax
      if (heroStripRef.current) {
        const shift = Math.min(scrollY * 0.14, 120);
        heroStripRef.current.style.transform = `translateX(${shift}px)`;
      }

      // 2. Work gallery horizontal rotation on scroll
      if (workSectionRef.current) {
        const rect = workSectionRef.current.getBoundingClientRect();
        if (rect.top < vh * 0.7 && rect.bottom > vh * 0.2) {
          const progress = Math.max(
            0,
            Math.min(1, (vh * 0.7 - rect.top) / (rect.height + vh * 0.3)),
          );
          const scrollIdx = Math.min(
            FEATURED_CAROUSEL_PROJECTS.length - 1,
            Math.floor(progress * FEATURED_CAROUSEL_PROJECTS.length),
          );
          if (scrollIdx !== lastScrollGalleryIdx.current) {
            lastScrollGalleryIdx.current = scrollIdx;
            setActiveIdx(scrollIdx);
          }
        }
      }

      // 3. Services SVG ribbon draw on scroll
      if (servicesSectionRef.current) {
        const sRect = servicesSectionRef.current.getBoundingClientRect();
        const sProg = Math.max(
          0.25,
          Math.min(1, (vh - sRect.top) / (sRect.height + vh * 0.2)),
        );
        ribbonRefs.current.forEach((pathEl, idx) => {
          if (!pathEl) return;
          const len = lengths[idx] || 1600;
          pathEl.style.strokeDashoffset = String(len * (1 - sProg));
        });
      }

      // 4. "وش أصمم" scattered pills fly in and snap into 4 columns
      if (skillsSectionRef.current) {
        if (scrollY === 0) {
          skillRefs.current.forEach((pill) => {
            if (pill) {
              pill.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg)';
            }
          });
        } else {
          const kRect = skillsSectionRef.current.getBoundingClientRect();
          const snapProgress = Math.max(
            0,
            Math.min(1, (vh * 0.9 - kRect.top) / (vh * 0.45)),
          );
          const scatterAmount = 1 - snapProgress;
          skillRefs.current.forEach((pill, i) => {
            if (!pill) return;
            const off = SKILLS_LIST[i]?.offset ?? { x: 0, y: 0, r: 0 };
            const tx = (off.x * scatterAmount).toFixed(1);
            const ty = (off.y * scatterAmount).toFixed(1);
            const rot = (off.r * scatterAmount).toFixed(1);
            pill.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen w-full">
      {/* =========================================================
           SECTION 1: HERO
           Designer seen from behind facing horizontal purple light trails,
           floating strip of work thumbnails, split headline, CTA button.
           ========================================================= */}
      <section
        id="hero"
        className="relative min-h-screen w-full overflow-hidden bg-surface flex flex-col justify-between pt-24 md:pt-28 pb-gutter-xl"
      >
        {/* Backdrop 3D Render */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SafeImage
            src={BRAND_ASSETS.heroBackdrop}
            alt="مصمم ثلاثي الأبعاد يقف أمام خطوط ضوئية بنفسجية متحركة"
            fallbackTitle="مالك (MR)"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/65 to-surface" />
          <div className="light-trail absolute top-1/3 inset-x-0 h-2 bg-gradient-to-l from-transparent via-lavender/60 to-transparent blur-md" />
          <div className="light-trail-delay absolute top-1/2 inset-x-0 h-3 bg-gradient-to-l from-transparent via-purple/70 to-transparent blur-lg" />
        </div>

        {/* Center Split Headline + CTA */}
        <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-gutter-lg md:px-gutter-xl flex flex-col justify-center gap-gutter-xl py-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-lg">
            <div className="md:col-span-5 text-center md:text-right">
              <h1 className="font-display text-display-2xl-mobile md:text-display-2xl text-on-surface text-balance leading-none">
                خلّ تصميمك
              </h1>
            </div>

            <div className="hidden md:block md:col-span-2" />

            <div className="md:col-span-5 text-center md:text-left">
              <p className="font-display text-display-2xl-mobile md:text-display-2xl text-on-surface text-balance leading-none">
                يوقّفهم
              </p>
            </div>
          </div>

          <div className="flex justify-center pt-gutter-md">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-purple text-on-purple font-label text-label-lg hover:bg-primary-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
            >
              <span>ابدأ مشروعك</span>
              <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Floating Strip of Work Thumbnails */}
        <div className="relative z-10 w-full overflow-hidden pt-gutter-md">
          <div
            ref={heroStripRef}
            className="flex items-center justify-center gap-gutter-md md:gap-gutter-lg px-gutter-lg transition-transform duration-scroll-scrub ease-scroll-scrub"
          >
            {HERO_THUMBNAIL_PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenProject(item, HERO_THUMBNAIL_PROJECTS)}
                aria-label={`عرض ${item.title}`}
                className="shrink-0 w-36 md:w-52 rounded-md overflow-hidden border border-outline-variant bg-surface-container-low hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-20 md:h-28 object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 2: WORK GALLERY
           Dark curved 3D room with project screens rotating horizontally on scroll,
           project name in huge type at the bottom.
           ========================================================= */}
      <section
        id="work"
        ref={workSectionRef}
        className="relative w-full bg-surface py-section-lg overflow-hidden border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-lavender">
                معرض الأعمال
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                أعمال مختارة
              </h2>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('gallery', undefined, 'all')}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-md hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>عرض كل الأعمال</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleGalleryStep(activeIdx - 1)}
                aria-label="المشروع السابق"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleGalleryStep(activeIdx + 1)}
                aria-label="المشروع التالي"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Dark Curved 3D Room Stage */}
          <div className="gallery-stage relative w-full py-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-purple/25 to-transparent" />

            <div className="relative z-10 h-[290px] sm:h-[340px] md:h-[380px] w-full flex items-center justify-center">
              {FEATURED_CAROUSEL_PROJECTS.map((project, i) => {
                const count = FEATURED_CAROUSEL_PROJECTS.length;
                let diff = i - activeIdx;
                if (diff > count / 2) diff -= count;
                if (diff < -count / 2) diff += count;

                const absDiff = Math.abs(diff);
                const isActive = diff === 0;
                const xPercent = diff * 68;
                const rotateY = diff * -22;
                const scale = isActive ? 1.04 : Math.max(0.7, 0.88 - (absDiff - 1) * 0.14);
                const opacity = isActive ? 1 : absDiff === 1 ? 0.68 : 0.34;
                const zIndex = 30 - absDiff * 10;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        onOpenProject(project, ALL_GALLERY_PROJECTS);
                      } else {
                        handleGalleryStep(i);
                      }
                    }}
                    aria-label={
                      isActive
                        ? `فتح تفاصيل ${project.title}`
                        : `اختيار ${project.title}`
                    }
                    className={`absolute left-1/2 top-1/2 w-44 sm:w-52 md:w-60 rounded-lg bg-surface border overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-all duration-500 ease-out ${
                      isActive
                        ? 'border-lavender shadow-2xl shadow-purple/30'
                        : 'border-outline-variant'
                    }`}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${xPercent}%) perspective(1100px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                    }}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      fallbackTitle={project.title}
                      className={`w-full ${project.aspectClass} object-cover`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Project Name in Huge Type at the Bottom */}
            <div className="relative z-20 mt-gutter-lg px-gutter-lg text-center flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-md text-lavender">
                {activeProject.category}
              </span>
              <h3 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
                {activeProject.title}
              </h3>
            </div>

            {/* Wide 16:9 Brand Identity Presentation Board */}
            <div className="relative z-10 mt-gutter-xl px-gutter-lg">
              <button
                type="button"
                onClick={() =>
                  onOpenProject(BRAND_BOARD_PROJECT, ALL_GALLERY_PROJECTS)
                }
                aria-label="تكبير لوحة نظام الهوية البصرية لتطبيق لفّة LFAA"
                className="block w-full max-w-4xl mx-auto rounded-lg overflow-hidden border border-lavender/40 hover:border-lavender bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer"
              >
                <SafeImage
                  src={BRAND_BOARD_PROJECT.image}
                  alt={BRAND_BOARD_PROJECT.alt}
                  fallbackTitle={BRAND_BOARD_PROJECT.title}
                  className="w-full aspect-video object-cover"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 3: ABOUT
           Stylized 3D character at a desk with a monitor, purple rim light,
           neon sign "إبداع بصري متكامل".
           ========================================================= */}
      <section
        id="about"
        className="relative w-full bg-surface py-section-lg overflow-hidden border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          {/* Character + Desk/Monitor + Neon Sign Stage */}
          <div className="lg:col-span-6 flex flex-col items-center gap-gutter-lg">
            <div className="px-gutter-lg py-gutter-sm rounded-full border border-lavender bg-surface-container-low">
              <p className="neon-sign font-headline text-title-lg text-lavender">
                إبداع بصري متكامل
              </p>
            </div>

            <div className="relative w-full max-w-md rounded-xl bg-surface-container-low border border-purple/60 p-gutter-md overflow-hidden">
              <div className="relative rounded-lg overflow-hidden bg-surface">
                <SafeImage
                  src={BRAND_ASSETS.aboutCharacter}
                  alt="شعار مالك MR ثلاثي الأبعاد"
                  fallbackTitle="مالك (MR Studio)"
                  className="w-full h-96 object-contain bg-surface p-6"
                />
                <div className="absolute inset-x-0 bottom-0 bg-surface-container/95 border-t border-lavender/40 px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <Monitor
                      className="w-5 h-5 text-lavender shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-md text-on-surface">
                      استوديو التصميم الإبداعي
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-lavender whitespace-nowrap shrink-0">
                    MR STUDIO
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* About Copy */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg text-right">
            <span className="font-label text-label-md text-lavender">
              عن المصمم
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              أنا مالك، مصمم جرافيك
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              متخصص في تصميم الهويات البصرية والمطبوعات وإبداعات السوشيال ميديا
              وواجهات المتاجر الإلكترونية، حيث أحول الأفكار إلى تصاميم متكاملة
              تجمع بين وضوح الرسالة وجاذبية الحضور الرقمي والمطبوع.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-purple text-on-purple font-label text-label-lg hover:bg-primary-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>نبذة عن المصمم</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-lg hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>استعرض الخدمات</span>
                <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 4: SERVICES
           Light background (#F5F3FA), thick ribbon lines in shades of purple
           that flow and bend down the page connecting the 4 services.
           ========================================================= */}
      <section
        id="services"
        ref={servicesSectionRef}
        className="relative w-full bg-surface-light text-on-surface-light py-section-lg overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl relative">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-purple">
              الخدمات
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-light text-balance">
              كيف أرفع مستوى مشروعك
            </h2>
          </div>

          <div className="relative py-gutter-lg">
            {/* Flowing & Bending Purple Ribbons SVG */}
            <svg
              viewBox="0 0 800 900"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
            >
              <path
                ref={(el) => {
                  ribbonRefs.current[0] = el;
                }}
                d="M 650 30 C 650 200, 150 180, 150 340 C 150 500, 650 480, 650 640 C 650 780, 200 780, 200 880"
                stroke="#6C35C9"
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  ribbonRefs.current[1] = el;
                }}
                d="M 675 30 C 675 200, 175 180, 175 340 C 175 500, 675 480, 675 640 C 675 780, 225 780, 225 880"
                stroke="#B69CFF"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  ribbonRefs.current[2] = el;
                }}
                d="M 625 30 C 625 200, 125 180, 125 340 C 125 500, 625 480, 625 640 C 625 780, 175 780, 175 880"
                stroke="#3F008D"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </svg>

            {/* Staggered 4 Services Connected by the Ribbons */}
            <div className="relative z-10 flex flex-col gap-gutter-xl md:gap-section-sm">
              {SERVICES_LIST.map((service) => (
                <div key={service.number} className={service.alignClass}>
                  <article
                    className={`rounded-xl ${service.surfaceClass} p-gutter-xl border-2 ${service.borderClass} flex flex-col gap-gutter-sm`}
                  >
                    <span
                      className={`font-label text-label-md tabular-nums ${service.numberClass}`}
                    >
                      {service.number}
                    </span>
                    <h3
                      className={`font-headline text-headline-lg-mobile md:text-headline-lg ${service.textClass}`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`font-body text-body-md ${service.textClass}`}
                    >
                      {service.description}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 5: "وش أصمم"
           Scattered pill tags that fly in, then snap into four columns.
           ========================================================= */}
      <section
        id="capabilities"
        ref={skillsSectionRef}
        className="relative w-full bg-surface py-section-lg overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="text-center flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-lavender">
              التخصصات والمهارات
            </span>
            <h2 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface">
              وش أصمم
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-gutter-md md:gap-gutter-lg">
            {SKILLS_LIST.map((skill, idx) => {
              const isSelected = selectedSkill === skill.label;
              return (
                <button
                  key={skill.label}
                  ref={(el) => {
                    skillRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setSelectedSkill(skill.label);
                    onNavigate('gallery', undefined, skill.filterKey);
                  }}
                  className={`skill-pill px-gutter-lg py-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender ${
                    isSelected
                      ? 'bg-purple text-on-purple border-purple'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:bg-purple hover:border-purple'
                  }`}
                >
                  <span>{skill.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 6: OUTRO
           Giant "مالك" filled with moving purple light,
           then a solid purple screen with the logo and contact details.
           ========================================================= */}
      <section id="contact" className="w-full">
        <div className="w-full bg-surface py-section-lg px-gutter-lg text-center border-t border-outline-variant overflow-hidden">
          <p className="font-label text-label-md text-lavender mb-gutter-md">
            جاهز لصناعة شيء استثنائي؟
          </p>
          <div className="py-gutter-md">
            <span className="giant-light-text font-display text-display-2xl-mobile md:text-display-2xl inline-block md:scale-125">
              مالك
            </span>
          </div>
        </div>

        <Footer id="contact-footer" />
      </section>
    </main>
  );
}
