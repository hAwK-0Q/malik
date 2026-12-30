import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AppPage, BRAND_ASSETS, CONTACT_INFO } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeaderAndDrawerProps {
  currentPage: AppPage;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function HeaderAndDrawer({
  currentPage,
  isOpen,
  onToggle,
  onNavigate,
}: HeaderAndDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggle(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onToggle]);

  const handleNavClick = (page: AppPage, sectionId?: string) => {
    onToggle(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      {/* Fixed Top Header: Small Logo Top-Right (RTL Start), "القائمة" Button Top-Left (RTL End) */}
      <header className="fixed top-0 inset-x-0 z-50 px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => handleNavClick('home', 'hero')}
          className="pointer-events-auto inline-flex items-center gap-gutter-sm rounded-md bg-surface/90 p-gutter-xs border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="العودة إلى الرئيسية — مالك MR"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="شعار مالك MR"
            fallbackTitle="MR"
            className="h-10 w-10 object-contain rounded-sm"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-expanded={isOpen}
          aria-controls="nav-drawer"
          className="pointer-events-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low/95 backdrop-blur-sm text-on-surface border border-outline-variant font-label text-label-lg hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
        >
          <Menu className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>القائمة</span>
        </button>
      </header>

      {/* Full-Screen RTL Navigation Overlay */}
      {isOpen && (
        <div
          id="nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل الرئيسية"
          className="fixed inset-0 z-50 bg-surface/98 backdrop-blur-md flex flex-col justify-between p-gutter-lg md:p-gutter-xl"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNavClick('home', 'hero')}
              aria-label="العودة إلى الرئيسية — مالك MR"
              className="inline-flex items-center rounded-md bg-surface/90 p-gutter-xs border border-outline-variant hover:border-lavender transition-colors cursor-pointer"
            >
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="شعار مالك MR"
                fallbackTitle="MR"
                className="h-10 w-10 object-contain rounded-sm"
              />
            </button>

            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="إغلاق القائمة"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:border-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="التنقل الرئيسي"
            className="flex flex-col gap-gutter-md max-w-2xl mx-auto w-full text-center"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home', 'hero')}
              className={`font-display text-display-lg-mobile md:text-display-lg transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'text-lavender'
                  : 'text-on-surface hover:text-lavender'
              }`}
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('gallery')}
              className={`font-display text-display-lg-mobile md:text-display-lg transition-colors cursor-pointer ${
                currentPage === 'gallery'
                  ? 'text-lavender'
                  : 'text-on-surface hover:text-lavender'
              }`}
            >
              معرض الأعمال
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`font-display text-display-lg-mobile md:text-display-lg transition-colors cursor-pointer ${
                currentPage === 'about'
                  ? 'text-lavender'
                  : 'text-on-surface hover:text-lavender'
              }`}
            >
              نبذة عن المصمم
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'services')}
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface hover:text-lavender transition-colors cursor-pointer"
            >
              الخدمات
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'capabilities')}
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface hover:text-lavender transition-colors cursor-pointer"
            >
              وش أصمم
            </button>
            <button
              type="button"
              onClick={() =>
                currentPage === 'home'
                  ? handleNavClick('home', 'contact')
                  : handleNavClick(currentPage, 'contact-footer')
              }
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface hover:text-lavender transition-colors cursor-pointer"
            >
              ابدأ مشروعك
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-gutter-lg text-on-surface-variant font-label text-label-md">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="hover:text-lavender transition-colors tabular-nums"
            >
              {CONTACT_INFO.whatsappDisplay}
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="hover:text-lavender transition-colors"
            >
              {CONTACT_INFO.instagramHandle}
            </a>
            <span aria-hidden="true">•</span>
            <span>{CONTACT_INFO.locationFull}</span>
          </div>
        </div>
      )}
    </>
  );
}
