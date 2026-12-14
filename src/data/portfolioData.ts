export type WorkCategory = 'Photography' | 'Videography' | 'Color & Edit';
export type GalleryFilter = 'All' | 'Pinned' | WorkCategory;
export type MediaType = 'photo' | 'video';

export interface VideoChapter {
  label: string;
  timeSec: number;
  note: string;
}

export interface PortfolioWork {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  pinned: boolean;
  mediaType: MediaType;
  year: string;
  location: string;
  client: string;
  role: string;
  image: string;
  aspectClass: string;
  bentoSpan: 'hero' | 'tall' | 'wide' | 'standard';
  description: string;
  instagramUrl: string;
  instagramEmbedUrl?: string;
  videoSrc?: string;
  exif: {
    camera: string;
    lens: string;
    settings: string;
    pipeline: string;
  };
  rawFilterCss: string;
  gradedFilterCss: string;
  durationSec?: number;
  chapters?: VideoChapter[];
  bookingType: BookingProjectType;
}

export interface GradingPreset {
  id: string;
  name: string;
  subtitle: string;
  workId: string;
  image: string;
  rawFilterCss: string;
  gradedFilterCss: string;
  metrics: {
    exposure: string;
    contrast: string;
    highlights: string;
    profile: string;
  };
  notes: string;
}

export type ArticleCategory = 'On Set' | 'Color & Edit' | 'Gear Notes';

export interface BtsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  location: string;
  coverImage: string;
  setupSpecs: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; body: string }>;
  takeaway: string;
}

export type BookingProjectType =
  | 'Photography'
  | 'Videography'
  | 'Photo & Video Editing'
  | 'Full Production';

export type BudgetTier =
  | 'Starter (₹20k – ₹45k)'
  | 'Editorial (₹45k – ₹1L)'
  | 'Commercial (₹1L – ₹2.5L)'
  | 'Custom Retainer';

export interface BookingInquiry {
  id: string;
  reference: string;
  clientName: string;
  email: string;
  projectType: BookingProjectType;
  budgetTier: BudgetTier;
  shootDate: string;
  isRemote: boolean;
  location: string;
  brief: string;
  createdAt: string;
  estimatedTurnaround: string;
}

export const ATHUL_PROFILE = {
  name: 'Athul Krishna',
  handle: '@mr_malickan',
  role: 'Photographer, Videographer & Visual Editor',
  location: 'Kochi, Kerala · Available Worldwide',
  portraitImage: '/src/assets/images/hero_athul_portrait_1797273822369.jpg',
  headline: 'Framing quiet drama in stills, motion, and color.',
  biography:
    'I am Athul Krishna—an independent photographer, cinematographer, and post-production editor crafting atmospheric visual stories. From twilight automotive reels and editorial portraits to precision RAW retouching and DaVinci Resolve color grading, every frame is built with restraint, rhythm, and tactile depth.',
  email: 'bookings@athulkrishna.studio',
  socials: [
    {
      label: 'Instagram',
      handle: '@mr_malickan',
      href: 'https://www.instagram.com/mr_malickan/?hl=en',
    },
    {
      label: 'YouTube',
      handle: 'Showreels',
      href: 'https://www.youtube.com/',
    },
    {
      label: 'Behance',
      handle: 'Stills Archive',
      href: 'https://www.behance.net/',
    },
    {
      label: 'Email',
      handle: 'Direct Inquiries',
      href: 'mailto:bookings@athulkrishna.studio',
    },
  ],
  metrics: [
    { value: '140+', label: 'Client Shoots & Edits Delivered' },
    { value: '48', label: 'Commercial & Music Reels Directed' },
    { value: '4K RAW', label: 'DaVinci & Lightroom Color Pipeline' },
    { value: '72 hrs', label: 'Typical First-Cut Turnaround' },
  ],
} as const;

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'monsoon-coastal-reel',
    title: 'Monsoon Blue Hour',
    subtitle: 'Pinned Showreel · Coastal Automotive Short',
    category: 'Videography',
    pinned: true,
    mediaType: 'video',
    year: '2026',
    location: 'Varkala Coastal Highway, Kerala',
    client: 'Personal Director Cut',
    role: 'Direction, Cinematography, Sound Design & Color Grade',
    image: '/src/assets/images/work_monsoon_cinema_1797273825006.jpg',
    aspectClass: 'aspect-[16/10]',
    bentoSpan: 'hero',
    description:
      'Captured in a twenty-minute blue-hour window after a coastal squall. Shot handheld at 24fps in S-Log3 to preserve wet asphalt reflections and warm tungsten headlamp spill against deep slate-blue monsoon mist.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: 'Sony FX3',
      lens: '35mm T1.5 Anamorphic',
      settings: '4K 24fps · 1/50s · ISO 12800',
      pipeline: 'S-Log3 → DaVinci Resolve Film Print LUT',
    },
    rawFilterCss: 'saturate(0.32) contrast(0.76) brightness(1.08)',
    gradedFilterCss: 'saturate(1.06) contrast(1.06) brightness(0.98)',
    durationSec: 48,
    chapters: [
      { label: '01. Mist Opening', timeSec: 0, note: 'Wide establishing coastal frame with ambient rain swell' },
      { label: '02. Ignition Cut', timeSec: 16, note: 'Rhythmic macro montage synced to engine resonance' },
      { label: '03. Twilight Drift', timeSec: 32, note: 'Low-angle tracking shot with warm headlamp halation' },
    ],
    bookingType: 'Videography',
  },
  {
    id: 'brutalist-light-study',
    title: 'Diagonal Study in Linen',
    subtitle: 'Pinned Editorial · Movement & Natural Shadow',
    category: 'Photography',
    pinned: true,
    mediaType: 'photo',
    year: '2026',
    location: 'Fort Kochi Concrete Gallery',
    client: 'Kala Contemporary Showcase',
    role: 'Photography, Creative Direction & Retouching',
    image: '/src/assets/images/work_editorial_portrait_1797273825549.jpg',
    aspectClass: 'aspect-[3/4]',
    bentoSpan: 'tall',
    description:
      'A single late-afternoon shaft of sunlight became the sole key light for this movement series. Edited with subtle skin-texture preservation and warm shadow roll-off to keep the raw concrete tactile.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: 'Sony A7 IV',
      lens: '50mm f/1.4 GM',
      settings: '1/1000s · f/1.8 · ISO 400',
      pipeline: 'Capture One RAW → Frequency Retouch',
    },
    rawFilterCss: 'saturate(0.45) contrast(0.78) brightness(1.06) sepia(0.06)',
    gradedFilterCss: 'saturate(1.02) contrast(1.08) brightness(0.99)',
    bookingType: 'Photography',
  },
  {
    id: 'obsidian-arches-campaign',
    title: 'Obsidian Under Concrete',
    subtitle: 'Pinned Commercial · Night Automotive Visual',
    category: 'Color & Edit',
    pinned: true,
    mediaType: 'photo',
    year: '2026',
    location: 'Kochi Architectural Pavilion',
    client: 'Apex Performance Motors',
    role: 'Stills Capture, Composite Cleanup & Color Grading',
    image: '/src/assets/images/work_automotive_night_1797273825695.jpg',
    aspectClass: 'aspect-[4/3]',
    bentoSpan: 'standard',
    description:
      'Sculpted matte bodywork photographed beneath monolithic arches using a single overhead sodium-balanced key. Post-production removed harsh specular clutter while elevating the wet stone reflections.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: 'Sony A7 IV',
      lens: '35mm f/1.4 GM',
      settings: '1/60s · f/2.8 · ISO 800 · CPL Filter',
      pipeline: 'Multi-exposure Blend → Photoshop & Lightroom Grade',
    },
    rawFilterCss: 'saturate(0.35) contrast(0.74) brightness(1.1)',
    gradedFilterCss: 'saturate(1.08) contrast(1.1) brightness(0.97)',
    bookingType: 'Photo & Video Editing',
  },
  {
    id: 'highland-first-light',
    title: 'Munnar First Light',
    subtitle: 'Fine Art Landscape · Atmospheric Monograph',
    category: 'Photography',
    pinned: false,
    mediaType: 'photo',
    year: '2025',
    location: 'Munnar Highlands, Kerala',
    client: 'Solstice Travel Monograph',
    role: 'Location Photography & Print Color Mastering',
    image: '/src/assets/images/work_misty_highlands_1797273825983.jpg',
    aspectClass: 'aspect-[4/3]',
    bentoSpan: 'standard',
    description:
      'Photographed at 5:42 AM as silver mist threaded across terraced tea slopes. Mastered with restrained emerald luminance and gentle peach horizon separation for archival matte printing.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: 'Sony A7 IV',
      lens: '24-70mm f/2.8 GM II @ 55mm',
      settings: '1/250s · f/5.6 · ISO 200',
      pipeline: 'RAW Dynamic Recovery → Matte Print Tone Curve',
    },
    rawFilterCss: 'saturate(0.38) contrast(0.78) brightness(1.09)',
    gradedFilterCss: 'saturate(1.04) contrast(1.06) brightness(0.98)',
    bookingType: 'Photography',
  },
  {
    id: 'resolve-night-session',
    title: 'Nocturne Grading Reel',
    subtitle: 'Post-Production Breakdown · DaVinci Resolve Pipeline',
    category: 'Color & Edit',
    pinned: false,
    mediaType: 'video',
    year: '2026',
    location: 'Athul Krishna Post Suite',
    client: 'Editorial Brand Film',
    role: 'Offline Edit, Color Science & Final Mastering',
    image: '/src/assets/images/work_color_suite_bts_1797273824925.jpg',
    aspectClass: 'aspect-[16/9]',
    bentoSpan: 'wide',
    description:
      'A behind-the-scenes look at transforming flat 10-bit log footage into cinema-ready tonal density—balancing skin warmth, controlled shadow compression, and organic 35mm grain structure.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: '10-bit 4:2:2 Log Source',
      lens: 'Calibrated Rec.709 / P3 Suite',
      settings: 'DaVinci Wide Gamut · 24fps Master',
      pipeline: 'Node Tree: CST → Balance → Halation → Grain',
    },
    rawFilterCss: 'saturate(0.30) contrast(0.72) brightness(1.12)',
    gradedFilterCss: 'saturate(1.08) contrast(1.08) brightness(0.98)',
    durationSec: 36,
    chapters: [
      { label: '01. Log Normalization', timeSec: 0, note: 'Color Space Transform into DaVinci Wide Gamut' },
      { label: '02. Skin & Shadow Split', timeSec: 12, note: 'Isolating midtone warmth against deep charcoal lows' },
      { label: '03. Film Texture Pass', timeSec: 24, note: 'Subtle halation and fine 35mm grain finish' },
    ],
    bookingType: 'Photo & Video Editing',
  },
  {
    id: 'director-self-study',
    title: 'Behind the Frame',
    subtitle: 'Studio Portrait Series · Rim Light Craft',
    category: 'Videography',
    pinned: false,
    mediaType: 'video',
    year: '2025',
    location: 'Kochi Studio Stage',
    client: 'Creator Profile Film',
    role: 'Cinematography, Lighting Design & Cut',
    image: '/src/assets/images/hero_athul_portrait_1797273822369.jpg',
    aspectClass: 'aspect-[4/3]',
    bentoSpan: 'standard',
    description:
      'Intimate creator profile study shot with a two-light darkroom setup—a soft diffused key paired with a crisp edge kicker to separate matte fabric from textured plaster.',
    instagramUrl: 'https://www.instagram.com/mr_malickan/?hl=en',
    exif: {
      camera: 'Sony FX3',
      lens: '50mm f/1.2 GM',
      settings: '4K 24fps · 1/50s · ISO 800',
      pipeline: 'S-Log3 → Warm Charcoal Portrait Grade',
    },
    rawFilterCss: 'saturate(0.36) contrast(0.75) brightness(1.08)',
    gradedFilterCss: 'saturate(1.05) contrast(1.07) brightness(0.98)',
    durationSec: 30,
    chapters: [
      { label: '01. Key Setup', timeSec: 0, note: 'Single softbox sculpting eye catchlights' },
      { label: '02. Rim Separation', timeSec: 15, note: 'Warm backlight tracing shoulder silhouette' },
    ],
    bookingType: 'Full Production',
  },
];

export const GRADING_PRESETS: GradingPreset[] = [
  {
    id: 'monsoon-blue-hour',
    name: 'Monsoon Blue Hour',
    subtitle: 'S-Log3 Cinema Grade · Split Teal & Amber',
    workId: 'monsoon-coastal-reel',
    image: '/src/assets/images/work_monsoon_cinema_1797273825006.jpg',
    rawFilterCss: 'saturate(0.28) contrast(0.72) brightness(1.12)',
    gradedFilterCss: 'saturate(1.12) contrast(1.09) brightness(0.97)',
    metrics: {
      exposure: '-0.35 EV',
      contrast: '+24%',
      highlights: 'Warm Roll-off',
      profile: '2383 Film Print',
    },
    notes:
      'Compresses flat S-Log3 shadows into velvety indigo-charcoal while letting practical tungsten headlights bloom cleanly without clipping.',
  },
  {
    id: 'editorial-monochrome',
    name: 'Editorial Monochrome',
    subtitle: 'Fine Art Portrait · Silver Gelatin Contrast',
    workId: 'brutalist-light-study',
    image: '/src/assets/images/work_editorial_portrait_1797273825549.jpg',
    rawFilterCss: 'saturate(0.42) contrast(0.76) brightness(1.08)',
    gradedFilterCss: 'grayscale(1) contrast(1.24) brightness(0.96)',
    metrics: {
      exposure: '-0.15 EV',
      contrast: '+32%',
      highlights: 'Protected +8',
      profile: 'Tri-X Silver Tone',
    },
    notes:
      'Converts warm directional window shafts into sculpted grayscale geometry while retaining crisp micro-contrast across raw concrete and fabric folds.',
  },
  {
    id: 'tungsten-commercial',
    name: 'Tungsten Commercial',
    subtitle: 'Automotive Retouch · Deep Obsidian Density',
    workId: 'obsidian-arches-campaign',
    image: '/src/assets/images/work_automotive_night_1797273825695.jpg',
    rawFilterCss: 'saturate(0.32) contrast(0.73) brightness(1.11)',
    gradedFilterCss: 'saturate(1.10) contrast(1.14) brightness(0.96)',
    metrics: {
      exposure: '-0.25 EV',
      contrast: '+28%',
      highlights: 'Sculpted Specular',
      profile: 'Commercial Neutral',
    },
    notes:
      'Deepens matte black paint curves and lifts warm overhead tungsten bounce across wet stonework for campaign-grade clarity.',
  },
];

export const BTS_ARTICLES: BtsArticle[] = [
  {
    id: 'chasing-blue-hour-monsoon',
    title: 'Chasing a 20-Minute Blue Hour Window on the Coastal Highway',
    excerpt:
      'How we planned camera blocking, weather sealing, and ISO 12800 dual-base exposure to shoot a full motorcycle reel before dusk vanished.',
    category: 'On Set',
    date: 'November 2026',
    readTime: '5 min read',
    location: 'Varkala, Kerala',
    coverImage: '/src/assets/images/work_monsoon_cinema_1797273825006.jpg',
    setupSpecs: [
      { label: 'Camera Body', value: 'Sony FX3 (Dual Base ISO 12800)' },
      { label: 'Glass', value: '35mm Anamorphic + 1/8 Black Mist' },
      { label: 'Stabilization', value: 'Handheld Top-Handle Rig' },
      { label: 'Weather Prep', value: 'Rain Sleeve & Microfiber Pouch' },
    ],
    sections: [
      {
        heading: 'Pre-visualizing Before the Rain Stops',
        body: 'Monsoon light changes every ninety seconds. Rather than chasing ten improvised angles, I walked the stretch of wet asphalt twenty minutes early with a viewfinder app to lock three exact compositions: the low wide silhouette, a tight chrome tank reflection, and a moving rear three-quarter frame.',
      },
      {
        heading: 'Why Dual-Base ISO Changed the Shoot',
        body: 'Shooting at ISO 12800 in S-Log3 meant zero artificial floodlights were needed. The motorcycle’s single halogen headlamp gave us a genuine warm anchor, bouncing off rain-slicked tarmac while the ocean mist naturally diffused the horizon.',
      },
      {
        heading: 'Cutting to Atmosphere, Not Just Speed',
        body: 'In the edit, I resisted hyper-fast whip transitions. Holding each wide frame half a beat longer lets the viewer feel the salt air and wet silence before the engine note cuts through.',
      },
    ],
    takeaway:
      'When weather gives you dramatic natural atmosphere, simplify your lighting kit to one honest practical source and spend your energy on framing.',
  },
  {
    id: 'grading-skin-tones-in-dark-rooms',
    title: 'Keeping Skin Tones Alive Inside High-Contrast Dark Grades',
    excerpt:
      'A walkthrough of my five-node DaVinci Resolve workflow for moody editorial films without muddying natural South Asian skin tones.',
    category: 'Color & Edit',
    date: 'October 2026',
    readTime: '6 min read',
    location: 'Kochi Post Suite',
    coverImage: '/src/assets/images/work_color_suite_bts_1797273824925.jpg',
    setupSpecs: [
      { label: 'Software', value: 'DaVinci Resolve Studio' },
      { label: 'Color Pipeline', value: 'DaVinci Wide Gamut / Intermediate' },
      { label: 'Reference Display', value: 'Calibrated OLED 10-bit Rec.709' },
      { label: 'Delivery', value: '4K ProRes 422 HQ + Vertical 9:16 Master' },
    ],
    sections: [
      {
        heading: 'Separate Shadow Density from Midtone Saturation',
        body: 'The fastest way to ruin a dark aesthetic is crushing shadows globally until faces turn gray or overly orange. I always build a clean exposure and white-balance node before touching any creative split-toning.',
      },
      {
        heading: 'Respecting the Vectorscope Skin Line',
        body: 'Using subtle hue-vs-hue and hue-vs-luminance curves keeps warm amber practical lights rich while protecting natural skin luminance. Even in a cool slate-blue environment, eyes and skin need a truthful organic center.',
      },
      {
        heading: 'Finishing with Subtle Texture',
        body: 'Modern digital sensors are clinically sharp. A measured 35mm fine grain pass and whisper-light highlight halation bind retouched stills and graded motion cuts into one unmistakable visual signature.',
      },
    ],
    takeaway:
      'Moody dark color grading is about controlled contrast and clean shadow separation—not underexposing your subject.',
  },
  {
    id: 'single-window-editorial-portrait',
    title: 'One Shaft of Sunlight: Directing Movement in Raw Concrete',
    excerpt:
      'Why turning off every studio strobe and waiting for the 4:15 PM sun angle produced my most pinned portrait series of the year.',
    category: 'On Set',
    date: 'September 2026',
    readTime: '4 min read',
    location: 'Fort Kochi',
    coverImage: '/src/assets/images/work_editorial_portrait_1797273825549.jpg',
    setupSpecs: [
      { label: 'Camera Body', value: 'Sony A7 IV' },
      { label: 'Lens', value: '50mm f/1.4 GM' },
      { label: 'Exposure', value: '1/1000s · f/1.8 · ISO 400' },
      { label: 'Light Source', value: 'Unmodified West Window + Negative Fill' },
    ],
    sections: [
      {
        heading: 'Letting Shadow Do Half the Composition',
        body: 'When you expose strictly for the brightest highlight hitting the dancer’s shoulder, the surrounding raw concrete falls naturally into deep charcoal. That negative space makes every gesture feel sculptural.',
      },
      {
        heading: 'Continuous Motion Over Static Posing',
        body: 'Instead of asking for frozen poses, we played slow ambient percussion and shot bursts at 1/1000s while linen fabric caught the diagonal beam. Authentic mid-turn micro-expressions always outperform rehearsed stillness.',
      },
    ],
    takeaway:
      'Expose for the highlight you care about most, and trust natural shadow to frame the story.',
  },
  {
    id: 'minimal-hybrid-camera-bag',
    title: 'My Minimal Hybrid Kit for Switching Between Stills and Reels',
    excerpt:
      'How I pack one compact backpack to shoot commercial photography and 4K cinema reels solo without slowing down a set.',
    category: 'Gear Notes',
    date: 'August 2026',
    readTime: '4 min read',
    location: 'Field Notes',
    coverImage: '/src/assets/images/work_automotive_night_1797273825695.jpg',
    setupSpecs: [
      { label: 'Cinema A-Cam', value: 'Sony FX3 + XLR Handle' },
      { label: 'Stills & B-Cam', value: 'Sony A7 IV' },
      { label: 'Core Primes', value: '35mm f/1.4 GM & 50mm f/1.4 GM' },
      { label: 'Filters', value: 'Magnetic VND 2–5 Stop + CPL' },
    ],
    sections: [
      {
        heading: 'Speed Beats Over-Rigging on Real Locations',
        body: 'Solo client shoots rarely give you an hour to rebalance a gimbal for every angle. Magnetic ND filters and matched filter threads across my 35mm and 50mm primes let me move from tripod automotive stills to handheld motion in under twenty seconds.',
      },
      {
        heading: 'Shared Color Science Saves Hours in Post',
        body: 'Matching custom profiles across both bodies ensures that stills delivered for billboards and reels delivered for Instagram feel cut from the exact same negative.',
      },
    ],
    takeaway:
      'A smaller, faster kit keeps your attention on timing, light, and directing people rather than wrestling hardware.',
  },
];

export const SERVICES_OVERVIEW: Array<{
  index: string;
  title: string;
  summary: string;
  deliverables: string;
  bookingType: BookingProjectType;
}> = [
  {
    index: '01',
    title: 'Editorial & Commercial Photography',
    summary:
      'Portraits, automotive campaigns, fashion lookbooks, and architectural stills shaped around directional light and clean negative space.',
    deliverables: 'Curated high-res retouched gallery · Print & web exports · Commercial usage',
    bookingType: 'Photography',
  },
  {
    index: '02',
    title: 'Cinematography & Reels Direction',
    summary:
      'Atmospheric brand films, music visuals, and high-retention vertical reels filmed in 4K 10-bit cinema profiles with intentional pacing.',
    deliverables: 'Master 4K film · Vertical 9:16 cuts · Sound design & licensed score',
    bookingType: 'Videography',
  },
  {
    index: '03',
    title: 'Photo Retouching & Video Color Grading',
    summary:
      'Remote post-production for creators, agencies, and brands—RAW editorial retouching, rhythm-driven offline edits, and DaVinci Resolve color grading.',
    deliverables: 'Custom film look · Skin-true retouching · Multi-aspect masters',
    bookingType: 'Photo & Video Editing',
  },
];
