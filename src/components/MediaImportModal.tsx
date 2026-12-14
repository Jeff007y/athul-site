import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, Instagram, Upload, X } from 'lucide-react';
import type { PortfolioWork, WorkCategory } from '../data/portfolioData';
import { parseInstagramPostUrl, validateMediaImport } from '../utils/portfolioLogic';

interface MediaImportModalProps {
  open: boolean;
  onClose: () => void;
  onAddWork: (work: PortfolioWork) => void;
  onUpdatePortrait: (portraitDataUrl: string) => void;
}

const CATEGORIES: WorkCategory[] = ['Photography', 'Videography', 'Color & Edit'];

export function MediaImportModal({
  open,
  onClose,
  onAddWork,
  onUpdatePortrait,
}: MediaImportModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WorkCategory>('Videography');
  const [location, setLocation] = useState('Kochi, Kerala');
  const [pinned, setPinned] = useState(true);
  const [instagramUrl, setInstagramUrl] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedType, setUploadedType] = useState<'photo' | 'video'>('photo');
  const [uploadedName, setUploadedName] = useState<string>('');
  const [setAsHeroPortrait, setSetAsHeroPortrait] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<'title' | 'source', string>>>({});

  if (!open) return null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    setUploadedType(isVideo ? 'video' : 'photo');
    setUploadedName(file.name);
    if (isVideo) {
      setCategory('Videography');
    }

    const objectUrl = URL.createObjectURL(file);
    setUploadedPreview(objectUrl);
    setErrors((prev) => ({ ...prev, source: undefined }));
  };

  const resetForm = () => {
    setTitle('');
    setCategory('Videography');
    setLocation('Kochi, Kerala');
    setPinned(true);
    setInstagramUrl('');
    setDescription('');
    setUploadedPreview(null);
    setUploadedType('photo');
    setUploadedName('');
    setSetAsHeroPortrait(false);
    setErrors({});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (setAsHeroPortrait && uploadedPreview && uploadedType === 'photo') {
      onUpdatePortrait(uploadedPreview);
      resetForm();
      onClose();
      return;
    }

    const validation = validateMediaImport({
      title,
      instagramPostUrl: instagramUrl,
      hasUploadedFile: Boolean(uploadedPreview),
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const parsedIg = parseInstagramPostUrl(instagramUrl);
    const mediaType: 'photo' | 'video' = uploadedPreview
      ? uploadedType
      : parsedIg?.kind === 'reel'
        ? 'video'
        : 'photo';

    const fallbackCover =
      mediaType === 'video'
        ? '/src/assets/images/work_monsoon_cinema_1797273825006.jpg'
        : '/src/assets/images/work_editorial_portrait_1797273825549.jpg';

    const newWork: PortfolioWork = {
      id: `imported-${Date.now()}`,
      title: title.trim(),
      subtitle: parsedIg
        ? `Imported from @mr_malickan · Instagram ${parsedIg.kind === 'reel' ? 'Reel' : 'Post'}`
        : `Uploaded Studio ${mediaType === 'video' ? 'Reel' : 'Still'}`,
      category,
      pinned,
      mediaType,
      year: String(new Date().getFullYear()),
      location: location.trim() || 'Kochi, Kerala',
      client: 'Athul Krishna (@mr_malickan)',
      role:
        category === 'Color & Edit'
          ? 'Retouching & Color Grading'
          : mediaType === 'video'
            ? 'Direction, Cinematography & Edit'
            : 'Photography & Retouching',
      image: uploadedPreview && uploadedType === 'photo' ? uploadedPreview : fallbackCover,
      videoSrc: uploadedPreview && uploadedType === 'video' ? uploadedPreview : undefined,
      instagramEmbedUrl: parsedIg?.embedUrl,
      aspectClass: mediaType === 'video' ? 'aspect-[16/10]' : 'aspect-[4/3]',
      bentoSpan: 'standard',
      description:
        description.trim() ||
        'Added directly from Athul Krishna’s @mr_malickan archive for full-screen showcase.',
      instagramUrl: parsedIg?.canonicalUrl || 'https://www.instagram.com/mr_malickan/?hl=en',
      exif: {
        camera: 'Sony FX3 / A7 IV',
        lens: '35mm / 50mm GM',
        settings: mediaType === 'video' ? '4K 24fps · 10-bit Log' : 'RAW Full-Frame Master',
        pipeline: 'DaVinci Resolve / Lightroom Studio',
      },
      rawFilterCss: 'saturate(0.32) contrast(0.75) brightness(1.08)',
      gradedFilterCss: 'saturate(1.06) contrast(1.06) brightness(0.99)',
      durationSec: mediaType === 'video' ? 32 : undefined,
      bookingType:
        category === 'Photography'
          ? 'Photography'
          : category === 'Videography'
            ? 'Videography'
            : 'Photo & Video Editing',
    };

    onAddWork(newWork);
    resetForm();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Import Instagram media or upload studio files"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl"
    >
      <div className="liquid-glass-bar relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[28px]">
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">
              Import from @mr_malickan or Upload Media
            </h3>
            <p className="text-xs text-white/60 mt-0.5">
              Instagram login-walls automated fetching—paste any public post/reel link or upload
              real photos & MP4 reels directly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media importer"
            className="liquid-glass-button inline-flex h-9 w-9 items-center justify-center rounded-xl text-white shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="overflow-y-auto p-6 space-y-5">
          {/* Option 1: Direct File Upload (Photo or Video) */}
          <div className="space-y-2">
            <label
              htmlFor="media-file-upload"
              className="block text-xs font-medium text-white/80"
            >
              Upload Real Photo or Video (.jpg, .png, .webp, .mp4, .mov)
            </label>
            <label
              htmlFor="media-file-upload"
              className="liquid-glass-subtle flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-dashed px-4 py-6 text-center transition-colors hover:border-[#64D2FF]/60"
            >
              <Upload className="h-5 w-5 text-[#64D2FF]" aria-hidden="true" />
              <span className="text-xs font-medium text-white">
                {uploadedName
                  ? `Selected: ${uploadedName} (${uploadedType})`
                  : 'Choose a photo or MP4 reel from your device'}
              </span>
              <input
                id="media-file-upload"
                type="file"
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {uploadedPreview && uploadedType === 'photo' && (
              <label className="inline-flex items-center gap-2 pt-1 text-xs text-white/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={setAsHeroPortrait}
                  onChange={(e) => setSetAsHeroPortrait(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0A84FF]"
                />
                <span>Use this uploaded photo as Athul’s Hero Portrait instead</span>
              </label>
            )}
          </div>

          {!setAsHeroPortrait && (
            <>
              {/* Option 2: Paste Instagram Post / Reel Link */}
              <div className="space-y-1.5">
                <label
                  htmlFor="instagram-post-url"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#64D2FF]" aria-hidden="true" />
                  <span>Or Paste an Instagram Post / Reel URL</span>
                </label>
                <input
                  id="instagram-post-url"
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => {
                    setInstagramUrl(e.target.value);
                    if (errors.source) setErrors((prev) => ({ ...prev, source: undefined }));
                  }}
                  placeholder="https://www.instagram.com/reel/C8xYz12AbCd/"
                  className="h-11 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#0A84FF] focus:outline-none"
                />
              </div>

              {errors.source && (
                <p className="flex items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.source}</span>
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="import-title" className="block text-xs font-medium text-white/80">
                    Project Title
                  </label>
                  <input
                    id="import-title"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                    }}
                    placeholder="e.g. Kochi Midnight Reel"
                    className="h-11 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#0A84FF] focus:outline-none"
                  />
                  {errors.title && (
                    <p className="flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.title}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="import-category"
                    className="block text-xs font-medium text-white/80"
                  >
                    Discipline
                  </label>
                  <select
                    id="import-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as WorkCategory)}
                    className="h-11 w-full rounded-xl border border-white/15 bg-[#0C101A] px-3.5 text-sm text-white focus:border-[#0A84FF] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="import-location"
                    className="block text-xs font-medium text-white/80"
                  >
                    Location
                  </label>
                  <input
                    id="import-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-11 w-full rounded-xl border border-white/15 bg-black/35 px-3.5 text-sm text-white focus:border-[#0A84FF] focus:outline-none"
                  />
                </div>

                <div className="flex items-end pb-2.5">
                  <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pinned}
                      onChange={(e) => setPinned(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#0A84FF]"
                    />
                    <span>Feature in Pinned collection</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="import-description"
                  className="block text-xs font-medium text-white/80"
                >
                  Short Caption (Optional)
                </label>
                <textarea
                  id="import-description"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Camera setup, location story, or color grading notes..."
                  className="w-full rounded-xl border border-white/15 bg-black/35 p-3 text-sm text-white placeholder:text-white/35 focus:border-[#0A84FF] focus:outline-none"
                />
              </div>
            </>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-white/12 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="liquid-glass-button rounded-xl px-4 py-2.5 text-xs font-medium text-white/85 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="apple-cta rounded-xl px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              {setAsHeroPortrait ? 'Update Hero Portrait' : 'Add to Portfolio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
