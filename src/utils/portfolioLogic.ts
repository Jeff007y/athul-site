import type {
  ArticleCategory,
  BookingProjectType,
  BtsArticle,
  BudgetTier,
  GalleryFilter,
  PortfolioWork,
} from '../data/portfolioData';

export function filterWorks(
  works: PortfolioWork[],
  filter: GalleryFilter,
  query = ''
): PortfolioWork[] {
  const normalizedQuery = query.trim().toLowerCase();

  return works.filter((work) => {
    const matchesCategory =
      filter === 'All'
        ? true
        : filter === 'Pinned'
          ? work.pinned
          : work.category === filter;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      work.title,
      work.subtitle,
      work.category,
      work.location,
      work.client,
      work.role,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getAdjacentWorkId(
  works: PortfolioWork[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (works.length === 0) {
    return null;
  }

  const index = works.findIndex((work) => work.id === currentId);
  if (index === -1) {
    return works[0].id;
  }

  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (index + delta + works.length) % works.length;
  return works[nextIndex].id;
}

export function formatTimecode(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function clampSplitPercent(value: number): number {
  if (Number.isNaN(value)) {
    return 50;
  }
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function filterArticles(
  articles: BtsArticle[],
  category: ArticleCategory | 'All',
  bookmarkedIds: string[],
  savedOnly: boolean
): BtsArticle[] {
  return articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    const matchesSaved = !savedOnly || bookmarkedIds.includes(article.id);
    return matchesCategory && matchesSaved;
  });
}

export interface BookingFormValues {
  clientName: string;
  email: string;
  projectType: BookingProjectType;
  budgetTier: BudgetTier;
  shootDate: string;
  isRemote: boolean;
  location: string;
  brief: string;
}

export type BookingValidationErrors = Partial<Record<keyof BookingFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBookingForm(
  values: BookingFormValues,
  todayIso: string
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (values.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!values.shootDate.trim()) {
    errors.shootDate = 'Please choose a preferred shoot or delivery date.';
  } else if (values.shootDate < todayIso) {
    errors.shootDate = 'Please select today or a future date.';
  }

  if (!values.isRemote && values.location.trim().length < 2) {
    errors.location = 'Please enter a shoot city or switch to Remote Editing.';
  }

  if (values.brief.trim().length < 15) {
    errors.brief = 'Share at least a short project brief (15+ characters).';
  }

  return errors;
}

export interface ProjectScopeEstimate {
  turnaround: string;
  deliverables: string;
  note: string;
}

export function estimateProjectScope(
  projectType: BookingProjectType,
  budgetTier: BudgetTier
): ProjectScopeEstimate {
  if (projectType === 'Photo & Video Editing') {
    return {
      turnaround: budgetTier === 'Starter (₹20k – ₹45k)' ? '48–72 hours' : '3–5 business days',
      deliverables: 'RAW retouched stills or DaVinci color-graded 4K & 9:16 masters',
      note: 'Remote file transfer via private Frame.io / Drive workspace.',
    };
  }

  if (projectType === 'Photography') {
    return {
      turnaround: budgetTier === 'Commercial (₹1L – ₹2.5L)' ? '5–7 business days' : '4–5 business days',
      deliverables: 'Half or full-day shoot · 25–60 master-retouched high-res stills',
      note: 'Includes pre-shoot lighting moodboard and private proofing gallery.',
    };
  }

  if (projectType === 'Videography') {
    return {
      turnaround: budgetTier === 'Starter (₹20k – ₹45k)' ? '5–7 business days' : '7–10 business days',
      deliverables: '4K cinema edit · Vertical Instagram reels · Custom color grade & sound mix',
      note: 'Shot on Sony FX3 10-bit S-Log3 with tailored sound design.',
    };
  }

  return {
    turnaround: '7–12 business days',
    deliverables: 'Combined stills campaign + 4K hero film + vertical reels & master retouching',
    note: 'End-to-end direction from pre-production treatment to final mastered exports.',
  };
}

export function generateBookingReference(date = new Date(), seed?: number): string {
  const year = date.getFullYear();
  const suffix =
    typeof seed === 'number'
      ? String(Math.abs(Math.floor(seed)) % 10000).padStart(4, '0')
      : String(Math.floor(1000 + Math.random() * 9000));
  return `AK-${year}-${suffix}`;
}

export interface ParsedInstagramPost {
  shortcode: string;
  kind: 'reel' | 'post';
  canonicalUrl: string;
  embedUrl: string;
}

const INSTAGRAM_POST_REGEX =
  /^https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9._]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/i;

export function parseInstagramPostUrl(rawUrl: string): ParsedInstagramPost | null {
  const trimmed = rawUrl.trim();
  const match = trimmed.match(INSTAGRAM_POST_REGEX);
  if (!match) {
    return null;
  }
  const segment = match[1].toLowerCase();
  const shortcode = match[2];
  const kind: 'reel' | 'post' = segment === 'p' ? 'post' : 'reel';
  const pathPrefix = kind === 'reel' ? 'reel' : 'p';
  return {
    shortcode,
    kind,
    canonicalUrl: `https://www.instagram.com/${pathPrefix}/${shortcode}/`,
    embedUrl: `https://www.instagram.com/${pathPrefix}/${shortcode}/embed/`,
  };
}

export interface MediaImportInput {
  title: string;
  instagramPostUrl: string;
  hasUploadedFile: boolean;
}

export function validateMediaImport(
  input: MediaImportInput
): Partial<Record<'title' | 'source', string>> {
  const errors: Partial<Record<'title' | 'source', string>> = {};
  if (input.title.trim().length < 2) {
    errors.title = 'Enter a project title (at least 2 characters).';
  }
  const hasValidIg = Boolean(parseInstagramPostUrl(input.instagramPostUrl));
  if (!input.hasUploadedFile && !hasValidIg) {
    errors.source =
      'Upload a photo/video file from your device or paste a valid Instagram post/reel URL.';
  }
  return errors;
}

