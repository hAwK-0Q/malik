import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  LayoutGrid,
  Maximize2,
} from 'lucide-react';
import {
  ALL_GALLERY_PROJECTS,
  AppPage,
  GALLERY_FILTERS,
  ProjectFilterKey,
  ProjectItem,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { Footer } from './Footer';

interface GalleryPageProps {
  initialFilter: ProjectFilterKey;
  onFilterChange: (filter: ProjectFilterKey) => void;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOpenProject: (project: ProjectItem, collection?: ProjectItem[]) => void;
}

export function GalleryPage({
  initialFilter,
  onFilterChange,
  onNavigate,
  onOpenProject,
}: GalleryPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'stage'>('stage');
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const filteredProjects = useMemo(() => {
    if (initialFilter === 'all') return ALL_GALLERY_PROJECTS;
    return ALL_GALLERY_PROJECTS.filter((p) => p.filterKey === initialFilter);
  }, [initialFilter]);

  const count = filteredProjects.length;
  const safeStageIdx = count > 0 ? activeStageIdx % count : 0;
  const currentStageProject = filteredProjects[safeStageIdx];

  const handleSelectFilter = (next: ProjectFilterKey) => {
    onFilterChange(next);
    setActiveStageIdx(0);
  };

  const handlePrev = () => {
    if (count === 0) return;
    setActiveStageIdx((safeStageIdx - 1 + count) % count);
  };

  const handleNext = () => {
    if (count === 0) return;
    setActiveStageIdx((safeStageIdx + 1) % count);
  };

  return (
    <main className="min-h-screen w-full pt-24 md:pt-28">
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl pt-gutter-md md:pt-gutter-xl pb-section-lg flex flex-col gap-gutter-xl">
        {/* Back link & Heading */}
        <div className="flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home', 'work')}
            className="self-start inline-flex items-center gap-gutter-xs text-lavender font-label text-label-md hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender rounded-sm cursor-pointer min-h-[40px]"
          >
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>العودة للبورتفوليو الرئيسي</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-lavender">
                معرض الأعمال
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
                الأعمال المختارة
              </h1>
            </div>

            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              مجموعة من الهويات البصرية وإعلانات السوشيال ميديا والبوسترات
              والشعارات ثلاثية الأبعاد — اضغط على أي عمل لعرضه بحجم كامل.
            </p>
          </div>
        </div>

        {/* Filter Controls & View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <div
            role="tablist"
            aria-label="تصفية الأعمال حسب التصنيف"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {GALLERY_FILTERS.map((item) => {
              const isActive = initialFilter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(item.key)}
                  className={`px-gutter-lg py-gutter-sm rounded-full border font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender ${
                    isActive
                      ? 'bg-purple text-on-purple border-purple'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-lavender'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant">
            <button
              type="button"
              onClick={() => setViewMode('stage')}
              aria-pressed={viewMode === 'stage'}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] transition-colors ${
                viewMode === 'stage'
                  ? 'bg-purple text-on-purple'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>منصة 3D</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] transition-colors ${
                viewMode === 'grid'
                  ? 'bg-purple text-on-purple'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>شبكة الأعمال</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Stage OR Grid View */}
        {viewMode === 'stage' && currentStageProject ? (
          <div className="relative w-full py-gutter-lg md:py-gutter-xl px-gutter-md md:px-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-purple/25 to-transparent" />

            {/* Stage Top Counter & Controls */}
            <div className="relative z-40 flex items-center justify-between gap-gutter-md mb-gutter-md">
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                {safeStageIdx + 1} / {count}
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="العمل السابق"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="العمل التالي"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 3D Fan Stage Container (cyclic positioning with explicit z-index) */}
            <div className="relative z-10 h-[310px] sm:h-[370px] md:h-[430px] w-full">
              {filteredProjects.map((project, i) => {
                let diff = i - safeStageIdx;
                if (count > 2) {
                  if (diff > count / 2) diff -= count;
                  if (diff < -count / 2) diff += count;
                }

                const absDiff = Math.abs(diff);
                if (absDiff > 2) return null;

                const isActive = diff === 0;
                const xPercent = diff * 62;
                const rotateY = diff * -24;
                const scale = isActive
                  ? 1
                  : absDiff === 1
                    ? 0.8
                    : 0.64;
                const opacity = isActive ? 1 : absDiff === 1 ? 0.65 : 0.3;
                const zIndex = 30 - absDiff * 10;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() =>
                      isActive
                        ? onOpenProject(project, filteredProjects)
                        : setActiveStageIdx(i)
                    }
                    aria-label={
                      isActive
                        ? `عرض ${project.title} بحجم كامل`
                        : `اختيار ${project.title}`
                    }
                    className={`absolute left-1/2 top-1/2 w-52 sm:w-64 md:w-72 rounded-xl bg-surface border overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-all duration-500 ease-out ${
                      isActive
                        ? 'border-lavender shadow-2xl shadow-purple/35'
                        : 'border-outline-variant hover:border-lavender/60'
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
                      className="w-full aspect-[4/5] object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Project Details */}
            <div className="relative z-40 mt-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-label-md font-label text-lavender">
                <span>{currentStageProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{currentStageProject.year}</span>
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {currentStageProject.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                {currentStageProject.description}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenProject(currentStageProject, filteredProjects)
                }
                className="mt-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-purple text-on-purple font-label text-label-md hover:bg-primary-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors cursor-pointer min-h-[44px]"
              >
                <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>عرض بحجم كامل</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project, filteredProjects)}
                className="group text-right rounded-xl bg-surface-container-low border border-outline-variant hover:border-lavender overflow-hidden flex flex-col h-full transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender"
              >
                <div className="w-full overflow-hidden bg-surface">
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    fallbackTitle={project.title}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <div className="flex items-center gap-gutter-xs font-label text-label-sm text-lavender">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h2 className="font-headline text-title-md text-on-surface">
                    {project.title}
                  </h2>
                  <p className="font-body text-label-md text-on-surface-variant line-clamp-2 mt-auto pt-gutter-xs">
                    {project.client}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <Footer id="contact-footer" />
    </main>
  );
}
