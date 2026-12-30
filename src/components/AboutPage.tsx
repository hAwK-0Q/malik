import { ArrowRight, Monitor } from 'lucide-react';
import {
  ABOUT_STATS,
  AppPage,
  BRAND_ASSETS,
  PROCESS_STEPS,
  ProjectFilterKey,
  STUDIO_TOOLS,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { Footer } from './Footer';

interface AboutPageProps {
  onNavigate: (page: AppPage, sectionId?: string, filter?: ProjectFilterKey) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="min-h-screen w-full pt-24 md:pt-28">
      {/* About Hero Stage */}
      <section
        id="about-hero"
        className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl pt-gutter-md md:pt-gutter-xl pb-section-lg"
      >
        <div className="mb-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('home', 'hero')}
            className="inline-flex items-center gap-gutter-xs text-lavender font-label text-label-md hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender rounded-sm cursor-pointer min-h-[40px]"
          >
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>العودة للبورتفوليو الرئيسي</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          {/* 3D Logo Showcase + Desk/Monitor Bar + Neon Sign */}
          <div className="lg:col-span-5 flex flex-col items-center gap-gutter-lg">
            <div className="px-gutter-lg py-gutter-sm rounded-full border border-lavender bg-surface-container-low">
              <p className="neon-sign font-headline text-title-lg text-lavender">
                إبداع بصري متكامل
              </p>
            </div>

            <div className="relative w-full max-w-md rounded-xl bg-surface-container-low border border-lavender/50 p-gutter-md overflow-hidden">
              <div className="relative rounded-lg overflow-hidden bg-surface">
                <SafeImage
                  src={BRAND_ASSETS.aboutLogoShowcase}
                  alt="شعار مالك MR ثلاثي الأبعاد"
                  fallbackTitle="مالك (MR)"
                  className="w-full aspect-[4/5] object-contain bg-surface p-6"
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

          {/* Bio & Key Facts */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg text-right">
            <span className="font-label text-label-md text-lavender">
              نبذة عن المصمم
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
              أنا مالك، مصمم جرافيك
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              متخصص في تصميم الهويات البصرية والمطبوعات وإبداعات السوشيال ميديا
              وواجهات المتاجر الإلكترونية، حيث أحول الأفكار إلى تصاميم متكاملة
              تجمع بين وضوح الرسالة وجاذبية الحضور الرقمي والمطبوع.
            </p>

            {/* Experience Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <span
                    className={`font-display text-headline-lg-mobile md:text-headline-lg text-lavender ${
                      stat.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('home', 'contact')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-purple text-on-purple font-label text-label-lg hover:bg-primary-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
              >
                <span>ابدأ مشروعك</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery', undefined, 'all')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-lg hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
              >
                <span>معرض الأعمال</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy & Process */}
      <section className="w-full bg-surface-container-low border-y border-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-lavender">
              منهجية العمل
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              كيف تتحول الفكرة إلى حضور بصري متكامل
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="h-full rounded-xl bg-surface border border-outline-variant p-gutter-xl flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-md text-lavender tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Studio Stack */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-lg flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-lavender">
            الأدوات والتقنيات
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            عدة الاستوديو
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto w-full items-center gap-gutter-md">
          {STUDIO_TOOLS.map((tool) => (
            <div
              key={tool}
              dir="ltr"
              className="px-gutter-lg py-gutter-md rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-lg text-center"
            >
              {tool}
            </div>
          ))}
        </div>
      </section>

      <Footer id="contact-footer" />
    </main>
  );
}
