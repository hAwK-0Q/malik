import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CONTACT_INFO, ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  collection: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectLightbox({
  project,
  collection,
  onClose,
  onSelectProject,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIndex = collection.findIndex((p) => p.id === project.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && collection.length > 1) {
        const nextIndex = (currentIndex + 1) % collection.length;
        onSelectProject(collection[nextIndex]);
      } else if (event.key === 'ArrowRight' && collection.length > 1) {
        const prevIndex =
          (currentIndex - 1 + collection.length) % collection.length;
        onSelectProject(collection[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, collection, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = collection.findIndex((p) => p.id === project.id);
  const canNavigate = collection.length > 1 && currentIndex >= 0;

  const handlePrev = () => {
    if (!canNavigate) return;
    const prevIndex =
      (currentIndex - 1 + collection.length) % collection.length;
    onSelectProject(collection[prevIndex]);
  };

  const handleNext = () => {
    if (!canNavigate) return;
    const nextIndex = (currentIndex + 1) % collection.length;
    onSelectProject(collection[nextIndex]);
  };

  const whatsappMessage = encodeURIComponent(
    `مرحباً مالك، أعجبني مشروع "${project.title}" وأرغب في الاستفسار عن تصميم مشابه.`,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-surface/95 backdrop-blur-md flex items-center justify-center p-gutter-md md:p-gutter-xl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-lavender">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق العرض"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* High-Resolution Image Viewer */}
        <div className="w-full rounded-lg overflow-hidden bg-surface border border-outline-variant flex items-center justify-center">
          <SafeImage
            src={project.image}
            alt={project.alt}
            fallbackTitle={project.title}
            className="w-full max-h-[58vh] object-contain"
          />
        </div>

        {/* Details & Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
              {project.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="المشروع السابق"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-lavender transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="المشروع التالي"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-lavender transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            <a
              href={`${CONTACT_INFO.whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-purple text-on-purple font-label text-label-md hover:bg-primary-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>اطلب تصميماً مشابهاً</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
