import { useRef, useState, type PointerEvent } from 'react';
import { ArrowDownRight, MoveHorizontal } from 'lucide-react';
import {
  GRADING_PRESETS,
  SERVICES_OVERVIEW,
  type BookingProjectType,
} from '../data/portfolioData';
import { clampSplitPercent } from '../utils/portfolioLogic';
import { MediaImage } from './MediaImage';

interface EditingCraftLabProps {
  onSelectService: (projectType: BookingProjectType) => void;
}

export function EditingCraftLab({ onSelectService }: EditingCraftLabProps) {
  const [selectedPresetId, setSelectedPresetId] = useState(GRADING_PRESETS[0].id);
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activePreset =
    GRADING_PRESETS.find((preset) => preset.id === selectedPresetId) ?? GRADING_PRESETS[0];

  const updateSplitFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(clampSplitPercent(ratio));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <>
      <section id="editing-lab" className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#64D2FF]">
              Post-Production & Color Science
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.03em] text-white">
              Interactive Photo & Video Editing Lab
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/65">
              Drag the glass divider or switch color studies to inspect how flat RAW and
              S-Log3 captures transform into vibrant, balanced editorial frames.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Liquid Glass Interactive Comparison Frame */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="liquid-glass rounded-[28px] p-2">
                <div
                  ref={stageRef}
                  data-testid="editing-compare-stage"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#0B0E17] select-none touch-none cursor-ew-resize"
                >
                  <MediaImage
                    src={activePreset.image}
                    alt={`${activePreset.name} final graded output`}
                    fallbackTitle={activePreset.name}
                    style={{ filter: activePreset.gradedFilterCss }}
                    className="h-full w-full object-cover pointer-events-none"
                  />

                  <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <MediaImage
                      src={activePreset.image}
                      alt={`${activePreset.name} ungraded RAW frame`}
                      fallbackTitle={activePreset.name}
                      style={{ filter: activePreset.rawFilterCss }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Specular Split Divider */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90 shadow-[0_0_16px_rgba(100,210,255,0.8)]"
                    style={{ left: `${splitPercent}%` }}
                  >
                    <div className="liquid-glass-bar absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="pointer-events-none absolute left-4 bottom-4 rounded-xl border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md">
                    RAW / S-Log3 Capture
                  </div>
                  <div className="pointer-events-none absolute right-4 bottom-4 rounded-xl border border-[#64D2FF]/35 bg-black/50 px-3 py-1.5 font-mono text-[11px] text-[#64D2FF] backdrop-blur-md">
                    {activePreset.name}
                  </div>
                </div>
              </div>

              <div className="liquid-glass-subtle flex items-center gap-4 rounded-2xl px-4 py-3">
                <label
                  htmlFor="editing-lab-slider"
                  className="text-xs font-medium text-white/80 whitespace-nowrap shrink-0"
                >
                  Compare Split
                </label>
                <input
                  id="editing-lab-slider"
                  type="range"
                  min={5}
                  max={95}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(clampSplitPercent(Number(e.target.value)))}
                  className="studio-range flex-1"
                />
                <span className="font-mono text-xs text-white tabular-nums w-10 text-right">
                  {splitPercent}%
                </span>
              </div>
            </div>

            {/* Right Liquid Glass Preset & Live Parameters Panel */}
            <div className="liquid-glass lg:col-span-4 flex flex-col justify-between gap-6 rounded-[28px] p-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-white/60 mb-3">Select Grading Study</p>
                  <div
                    className="flex flex-col gap-2"
                    role="radiogroup"
                    aria-label="Color grading presets"
                  >
                    {GRADING_PRESETS.map((preset) => {
                      const isActive = preset.id === activePreset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          onClick={() => setSelectedPresetId(preset.id)}
                          className={`rounded-2xl border p-3.5 text-left transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#64D2FF]/60 bg-[#0A84FF]/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                              : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/20 hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold">{preset.name}</span>
                            {isActive && (
                              <span className="font-mono text-[11px] text-[#64D2FF]">Active</span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-white/55">{preset.subtitle}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs">
                  <div className="space-y-1">
                    <dt className="text-white/55">Exposure</dt>
                    <dd className="font-mono text-sm text-white tabular-nums">
                      {activePreset.metrics.exposure}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-white/55">Contrast</dt>
                    <dd className="font-mono text-sm text-white tabular-nums">
                      {activePreset.metrics.contrast}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-white/55">Highlights</dt>
                    <dd className="font-mono text-sm text-white">
                      {activePreset.metrics.highlights}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-white/55">Profile</dt>
                    <dd className="font-mono text-sm text-[#64D2FF]">
                      {activePreset.metrics.profile}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs leading-relaxed text-white/70 border-t border-white/10 pt-4">
                  {activePreset.notes}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectService('Photo & Video Editing')}
                className="liquid-glass-button inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white cursor-pointer"
              >
                <span>Commission Remote Editing or Grade</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#64D2FF]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Disciplines in Translucent Liquid Glass Container */}
      <section id="services" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#64D2FF]">Studio Disciplines</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.03em] text-white">
              End-to-End Capture & Post-Production
            </h2>
          </div>

          <div className="liquid-glass mt-8 divide-y divide-white/10 rounded-[28px] px-6 sm:px-8">
            {SERVICES_OVERVIEW.map((service) => (
              <div
                key={service.index}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#64D2FF] tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <p className="text-sm leading-relaxed text-white/75">{service.summary}</p>
                  <p className="text-xs font-mono text-white/55">{service.deliverables}</p>
                </div>

                <div className="lg:col-span-2 lg:flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.bookingType)}
                    className="liquid-glass-button inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire Now</span>
                    <ArrowDownRight className="h-3.5 w-3.5 text-[#64D2FF]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
