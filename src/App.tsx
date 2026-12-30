import { useCallback, useEffect, useState } from 'react';
import {
  ALL_GALLERY_PROJECTS,
  AppPage,
  ProjectFilterKey,
  ProjectItem,
} from './data/portfolioData';
import { HeaderAndDrawer } from './components/HeaderAndDrawer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { GalleryPage } from './components/GalleryPage';
import { ProjectLightbox } from './components/ProjectLightbox';

function parsePageFromHash(): AppPage {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'about-page') return 'about';
  if (hash === 'gallery-page') return 'gallery';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    parsePageFromHash(),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<ProjectFilterKey>('all');
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem | null;
    collection: ProjectItem[];
  }>({
    project: null,
    collection: ALL_GALLERY_PROJECTS,
  });

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = parsePageFromHash();
      setCurrentPage(nextPage);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === 'about') {
      document.title = 'نبذة عن المصمم — مالك (MR)';
    } else if (currentPage === 'gallery') {
      document.title = 'معرض الأعمال — مالك (MR)';
    } else {
      document.title = 'مالك (MR) — مصمم جرافيك';
    }
  }, [currentPage]);

  const handleNavigate = useCallback(
    (page: AppPage, sectionId?: string, filter?: ProjectFilterKey) => {
      if (filter) {
        setGalleryFilter(filter);
      }

      const targetChanged = page !== currentPage;
      setCurrentPage(page);

      if (page === 'about') {
        window.history.pushState(null, '', '#about-page');
      } else if (page === 'gallery') {
        window.history.pushState(null, '', '#gallery-page');
      } else {
        window.history.pushState(
          null,
          '',
          sectionId ? `#${sectionId}` : '#hero',
        );
      }

      if (sectionId) {
        const delay = targetChanged ? 60 : 0;
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, delay);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage],
  );

  const handleOpenProject = useCallback(
    (project: ProjectItem, collection: ProjectItem[] = ALL_GALLERY_PROJECTS) => {
      setLightboxState({ project, collection });
    },
    [],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, project: null }));
  }, []);

  const handleSelectLightboxProject = useCallback((project: ProjectItem) => {
    setLightboxState((prev) => ({ ...prev, project }));
  }, []);

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface font-body overflow-x-hidden">
      <HeaderAndDrawer
        currentPage={currentPage}
        isOpen={drawerOpen}
        onToggle={setDrawerOpen}
        onNavigate={handleNavigate}
      />

      {currentPage === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProject}
        />
      )}

      {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

      {currentPage === 'gallery' && (
        <GalleryPage
          initialFilter={galleryFilter}
          onFilterChange={setGalleryFilter}
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProject}
        />
      )}

      <ProjectLightbox
        project={lightboxState.project}
        collection={lightboxState.collection}
        onClose={handleCloseLightbox}
        onSelectProject={handleSelectLightboxProject}
      />
    </div>
  );
}
