import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Instagram, Mail, Trash2 } from 'lucide-react';
import {
  ATHUL_PROFILE,
  type BookingInquiry,
  type BookingProjectType,
  type BudgetTier,
} from '../data/portfolioData';
import {
  estimateProjectScope,
  generateBookingReference,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
} from '../utils/portfolioLogic';

interface BookingSectionProps {
  selectedProjectType: BookingProjectType;
  onProjectTypeChange: (type: BookingProjectType) => void;
  inquiries: BookingInquiry[];
  onAddInquiry: (inquiry: BookingInquiry) => void;
  onDeleteInquiry: (id: string) => void;
}

const PROJECT_TYPES: BookingProjectType[] = [
  'Photography',
  'Videography',
  'Photo & Video Editing',
  'Full Production',
];

const BUDGET_TIERS: BudgetTier[] = [
  'Starter (₹20k – ₹45k)',
  'Editorial (₹45k – ₹1L)',
  'Commercial (₹1L – ₹2.5L)',
  'Custom Retainer',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedProjectType,
  onProjectTypeChange,
  inquiries,
  onAddInquiry,
  onDeleteInquiry,
}: BookingSectionProps) {
  const todayIso = getTodayIso();

  const [values, setValues] = useState<BookingFormValues>({
    clientName: '',
    email: '',
    projectType: selectedProjectType,
    budgetTier: 'Editorial (₹45k – ₹1L)',
    shootDate: '',
    isRemote: selectedProjectType === 'Photo & Video Editing',
    location: '',
    brief: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedInquiry, setConfirmedInquiry] = useState<BookingInquiry | null>(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      projectType: selectedProjectType,
      isRemote: selectedProjectType === 'Photo & Video Editing' ? true : prev.isRemote,
    }));
  }, [selectedProjectType]);

  const scopeEstimate = estimateProjectScope(values.projectType, values.budgetTier);

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const reference = generateBookingReference();
    const newInquiry: BookingInquiry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference,
      clientName: values.clientName.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      budgetTier: values.budgetTier,
      shootDate: values.shootDate,
      isRemote: values.isRemote,
      location: values.isRemote ? 'Remote Post-Production' : values.location.trim(),
      brief: values.brief.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      estimatedTurnaround: scopeEstimate.turnaround,
    };

    onAddInquiry(newInquiry);
    setConfirmedInquiry(newInquiry);
    setErrors({});
    setValues({
      clientName: '',
      email: '',
      projectType: values.projectType,
      budgetTier: values.budgetTier,
      shootDate: '',
      isRemote: values.projectType === 'Photo & Video Editing',
      location: '',
      brief: '',
    });
  };

  const buildMailtoLink = (inquiry: BookingInquiry) => {
    const subject = encodeURIComponent(
      `Booking Request ${inquiry.reference} — ${inquiry.projectType}`
    );
    const body = encodeURIComponent(
      `Hi Athul,\n\nReference: ${inquiry.reference}\nName: ${inquiry.clientName}\nProject: ${inquiry.projectType}\nBudget: ${inquiry.budgetTier}\nTarget Date: ${inquiry.shootDate}\nLocation: ${inquiry.location}\n\nBrief:\n${inquiry.brief}`
    );
    return `mailto:${ATHUL_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="book" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Booking Intro, Live Glass Scope Preview & Saved Inquiries */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#64D2FF]">Client Booking</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.03em] text-white">
                Commission a Shoot or Post-Production Edit
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/65">
                Available across Kerala, major Indian cities, and worldwide for remote photo
                retouching, reel editing, and DaVinci Resolve color grading. Replies typically
                arrive within 24 hours.
              </p>
            </div>

            <div
              data-testid="scope-estimator"
              className="liquid-glass rounded-[26px] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <span className="text-xs font-medium text-white/60">Selected Scope Preview</span>
                <span className="font-mono text-xs text-[#64D2FF]">{values.projectType}</span>
              </div>

              <dl className="space-y-3 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/55">Estimated Turnaround</dt>
                  <dd className="font-mono text-white tabular-nums">{scopeEstimate.turnaround}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-white/55">Typical Deliverables</dt>
                  <dd className="text-white/85 leading-relaxed">{scopeEstimate.deliverables}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-white/55">Workflow Note</dt>
                  <dd className="text-white/60 leading-relaxed">{scopeEstimate.note}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2 text-xs text-white/60">
              <p className="font-medium text-white/80">Prefer a direct message?</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={ATHUL_PROFILE.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#64D2FF] transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Instagram DM @mr_malickan</span>
                </a>
                <a
                  href={`mailto:${ATHUL_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#64D2FF] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ATHUL_PROFILE.email}</span>
                </a>
              </div>
            </div>

            {inquiries.length > 0 && (
              <div
                data-testid="saved-inquiries-list"
                className="liquid-glass-subtle rounded-[24px] p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-white">Your Submitted Inquiries</h3>
                  <span className="font-mono text-xs text-white/60 tabular-nums">
                    {inquiries.length} saved
                  </span>
                </div>
                <ul className="divide-y divide-white/10">
                  {inquiries.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono text-[#64D2FF]">{item.reference}</span>
                          <span aria-hidden="true" className="text-white/35">
                            ·
                          </span>
                          <span className="text-white font-medium truncate">
                            {item.projectType}
                          </span>
                        </div>
                        <p className="text-xs text-white/60">
                          {item.clientName} · Target {item.shootDate} · {item.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteInquiry(item.id)}
                        aria-label={`Remove booking inquiry ${item.reference}`}
                        className="p-1.5 text-white/45 transition-colors hover:text-rose-400 cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Translucent Liquid Glass Booking Form */}
          <div className="liquid-glass lg:col-span-7 rounded-[28px] p-6 sm:p-8">
            {confirmedInquiry ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-[#64D2FF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-[#64D2FF]">
                      Booking Inquiry Logged · {confirmedInquiry.reference}
                    </p>
                    <h3 className="font-display text-3xl font-semibold text-white">
                      Thank you, {confirmedInquiry.clientName}.
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      Your project brief has been saved with reference{' '}
                      <span className="font-mono text-white">{confirmedInquiry.reference}</span>.
                      Athul will review availability for {confirmedInquiry.shootDate} and follow up
                      at {confirmedInquiry.email}.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-white/10 border-y border-white/10 text-xs">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-white/55">Discipline</dt>
                    <dd className="text-white font-medium">{confirmedInquiry.projectType}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-white/55">Budget Range</dt>
                    <dd className="text-white">{confirmedInquiry.budgetTier}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-white/55">Location / Mode</dt>
                    <dd className="text-white">{confirmedInquiry.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-white/55">Estimated Turnaround</dt>
                    <dd className="font-mono text-white">{confirmedInquiry.estimatedTurnaround}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoLink(confirmedInquiry)}
                    className="apple-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Copy via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedInquiry(null)}
                    className="liquid-glass-button rounded-xl px-4 py-2.5 text-xs font-medium text-white cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-medium text-white/80">
                    What are we creating together?
                  </legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PROJECT_TYPES.map((type) => {
                      const isSelected = values.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            onProjectTypeChange(type);
                            updateField('projectType', type);
                            if (type === 'Photo & Video Editing') {
                              updateField('isRemote', true);
                            }
                          }}
                          className={`rounded-xl border px-4 py-3 text-left text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#64D2FF]/65 bg-[#0A84FF]/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                              : 'border-white/12 bg-black/25 text-white/75 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-white/80"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      name="clientName"
                      type="text"
                      value={values.clientName}
                      onChange={(e) => updateField('clientName', e.target.value)}
                      placeholder="e.g. Arjun Menon"
                      aria-invalid={Boolean(errors.clientName)}
                      aria-describedby={errors.clientName ? 'booking-name-error' : undefined}
                      className={`h-11 w-full rounded-xl border bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none ${
                        errors.clientName
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/14 focus:border-[#0A84FF]'
                      }`}
                    />
                    {errors.clientName && (
                      <p
                        id="booking-name-error"
                        className="flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.clientName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-medium text-white/80"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@brand.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'booking-email-error' : undefined}
                      className={`h-11 w-full rounded-xl border bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/14 focus:border-[#0A84FF]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="booking-email-error"
                        className="flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-white/80"
                    >
                      Preferred Shoot or Delivery Date
                    </label>
                    <input
                      id="booking-date"
                      name="shootDate"
                      type="date"
                      min={todayIso}
                      value={values.shootDate}
                      onChange={(e) => updateField('shootDate', e.target.value)}
                      aria-invalid={Boolean(errors.shootDate)}
                      aria-describedby={errors.shootDate ? 'booking-date-error' : undefined}
                      className={`h-11 w-full rounded-xl border bg-black/35 px-3.5 text-sm text-white focus:outline-none ${
                        errors.shootDate
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/14 focus:border-[#0A84FF]'
                      }`}
                    />
                    {errors.shootDate && (
                      <p
                        id="booking-date-error"
                        className="flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.shootDate}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-budget"
                      className="block text-xs font-medium text-white/80"
                    >
                      Estimated Budget Tier
                    </label>
                    <select
                      id="booking-budget"
                      name="budgetTier"
                      value={values.budgetTier}
                      onChange={(e) => updateField('budgetTier', e.target.value as BudgetTier)}
                      className="h-11 w-full rounded-xl border border-white/14 bg-[#0C101A] px-3.5 text-sm text-white focus:border-[#0A84FF] focus:outline-none"
                    >
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-medium text-white/80"
                    >
                      Shoot Location
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs text-white/75 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={values.isRemote}
                        onChange={(e) => updateField('isRemote', e.target.checked)}
                        className="h-4 w-4 rounded accent-[#0A84FF]"
                      />
                      <span>Remote editing / file delivery only</span>
                    </label>
                  </div>

                  {!values.isRemote && (
                    <>
                      <input
                        id="booking-location"
                        name="location"
                        type="text"
                        value={values.location}
                        onChange={(e) => updateField('location', e.target.value)}
                        placeholder="e.g. Kochi, Bengaluru, Mumbai, or destination"
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={errors.location ? 'booking-location-error' : undefined}
                        className={`h-11 w-full rounded-xl border bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none ${
                          errors.location
                            ? 'border-rose-500 focus:border-rose-400'
                            : 'border-white/14 focus:border-[#0A84FF]'
                        }`}
                      />
                      {errors.location && (
                        <p
                          id="booking-location-error"
                          className="flex items-center gap-1.5 text-xs text-rose-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.location}</span>
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="booking-brief"
                      className="block text-xs font-medium text-white/80"
                    >
                      Project Brief & Visual References
                    </label>
                    <span className="font-mono text-[11px] text-white/45 tabular-nums">
                      {values.brief.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    id="booking-brief"
                    name="brief"
                    rows={4}
                    value={values.brief}
                    onChange={(e) => updateField('brief', e.target.value)}
                    placeholder="Share your concept, deliverables needed (stills, reels, color grade), and any reference links..."
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={errors.brief ? 'booking-brief-error' : undefined}
                    className={`w-full rounded-xl border bg-black/35 p-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none ${
                      errors.brief
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/14 focus:border-[#0A84FF]'
                    }`}
                  />
                  {errors.brief && (
                    <p
                      id="booking-brief-error"
                      className="flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-white/50">
                    No deposit required to request availability.
                  </p>
                  <button
                    type="submit"
                    className="apple-cta rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Booking Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
