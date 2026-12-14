import { useEffect, useState } from 'react';
import {
  ATHUL_PROFILE,
  PORTFOLIO_WORKS,
  type BookingInquiry,
  type BookingProjectType,
  type PortfolioWork,
} from './data/portfolioData';
import { getAdjacentWorkId } from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { FullscreenMediaViewer } from './components/FullscreenMediaViewer';
import { EditingCraftLab } from './components/EditingCraftLab';
import { BtsJournalSection } from './components/BtsJournalSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { MediaImportModal } from './components/MediaImportModal';

const BOOKMARKS_STORAGE_KEY = 'athul_bts_bookmarks_v1';
const INQUIRIES_STORAGE_KEY = 'athul_booking_inquiries_v1';

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [works, setWorks] = useState<PortfolioWork[]>(PORTFOLIO_WORKS);
  const [portraitSrc, setPortraitSrc] = useState<string>(ATHUL_PROFILE.portraitImage);
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [selectedBookingType, setSelectedBookingType] =
    useState<BookingProjectType>('Photography');

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorageJson<string[]>(BOOKMARKS_STORAGE_KEY, [])
  );
  const [inquiries, setInquiries] = useState<BookingInquiry[]>(() =>
    readStorageJson<BookingInquiry[]>(INQUIRIES_STORAGE_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [inquiries]);

  const activeWorkIndex = activeWorkId
    ? works.findIndex((work) => work.id === activeWorkId)
    : -1;
  const activeWork: PortfolioWork | null =
    activeWorkIndex >= 0 ? works[activeWorkIndex] : null;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookForType = (projectType: BookingProjectType) => {
    setSelectedBookingType(projectType);
    setActiveWorkId(null);
    window.setTimeout(() => scrollToSection('book'), 50);
  };

  const handleNavigateViewer = (direction: 'prev' | 'next') => {
    if (!activeWorkId) return;
    const nextId = getAdjacentWorkId(works, activeWorkId, direction);
    if (nextId) {
      setActiveWorkId(nextId);
    }
  };

  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const handleAddInquiry = (inquiry: BookingInquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddWork = (work: PortfolioWork) => {
    setWorks((prev) => [work, ...prev]);
  };

  return (
    <div className="min-h-screen text-[#F5F5F7]">
      <Navbar onBookClick={() => scrollToSection('book')} />

      <main>
        <HeroSection
          portraitSrc={portraitSrc}
          onBookClick={() => scrollToSection('book')}
          onExploreWorksClick={() => scrollToSection('works')}
        />

        <PortfolioGallery
          works={works}
          onSelectWork={(work) => setActiveWorkId(work.id)}
          onOpenImportModal={() => setImportModalOpen(true)}
        />

        <EditingCraftLab onSelectService={handleBookForType} />

        <BtsJournalSection
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
        />

        <BookingSection
          selectedProjectType={selectedBookingType}
          onProjectTypeChange={setSelectedBookingType}
          inquiries={inquiries}
          onAddInquiry={handleAddInquiry}
          onDeleteInquiry={handleDeleteInquiry}
        />
      </main>

      <Footer />

      <FullscreenMediaViewer
        work={activeWork}
        worksCount={works.length}
        currentIndex={Math.max(0, activeWorkIndex)}
        onClose={() => setActiveWorkId(null)}
        onNavigate={handleNavigateViewer}
        onBookSimilar={handleBookForType}
      />

      <MediaImportModal
        open={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onAddWork={handleAddWork}
        onUpdatePortrait={(src) => setPortraitSrc(src)}
      />
    </div>
  );
}
