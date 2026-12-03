import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageSquare, Phone, AlertCircle } from 'lucide-react';
import { BRAND } from '../data/brand';
import { PROJECTS } from '../data/projects';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryIntent,
  type EnquiryPayload,
} from '../utils/validation';

interface EnquiryFormProps {
  defaultProjectSlug?: string;
  defaultIntent?: EnquiryIntent;
}

const INTENT_OPTIONS: Array<{ value: EnquiryIntent; label: string }> = [
  { value: 'site-visit', label: 'Schedule a Site Visit' },
  { value: 'callback', label: 'Request a Callback' },
  { value: 'project-info', label: 'Explore Projects' },
];

export function EnquiryForm({
  defaultProjectSlug = 'portfolio-general',
  defaultIntent = 'site-visit',
}: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryPayload>({
    fullName: '',
    phone: '',
    email: '',
    projectSlug: defaultProjectSlug,
    intent: defaultIntent,
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    payload: EnquiryPayload;
    projectName: string;
    referenceId: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const selectedProjectName =
    form.projectSlug === 'portfolio-general'
      ? 'HUM Developers Residential Portfolio'
      : PROJECTS.find((p) => p.slug === form.projectSlug)?.name ?? 'HUM Developers';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateEnquiry(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    // Frontend-only submission: persist enquiry receipt locally and provide instant WhatsApp & Email dispatch.
    try {
      const referenceId = `HUM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      const existing = JSON.parse(localStorage.getItem('hum_enquiries') || '[]');
      localStorage.setItem(
        'hum_enquiries',
        JSON.stringify([
          { ...form, projectName: selectedProjectName, referenceId, createdAt: new Date().toISOString() },
          ...existing.slice(0, 9),
        ])
      );
      setSubmittedRecord({
        payload: form,
        projectName: selectedProjectName,
        referenceId,
      });
    } catch {
      setSubmitError(
        'Could not save your enquiry locally. Please dispatch directly via WhatsApp or call +91 9372090514.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    const waUrl = buildWhatsAppUrl(
      submittedRecord.projectName,
      submittedRecord.payload.intent,
      submittedRecord.payload.fullName
    );
    const mailUrl = buildMailtoUrl(submittedRecord.payload, submittedRecord.projectName);

    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#B08D57] bg-[#1D1B18] p-6 sm:p-8 text-[#F6EEE1]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B08D57]" />
          <div>
            <h3 className="font-display text-2xl text-[#F6EEE1]">
              Enquiry Prepared ({submittedRecord.referenceId})
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#C8C1B4]">
              Thank you, {submittedRecord.payload.fullName.trim()}. Your{' '}
              {submittedRecord.payload.intent.replace('-', ' ')} request for{' '}
              <span className="text-[#F6EEE1]">{submittedRecord.projectName}</span> is
              validated. Send it directly to our Mumbai sales desk via WhatsApp or email below:
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center gap-2 bg-[#B08D57] px-5 py-3 text-sm font-medium text-[#141311] hover:bg-[#c5a16a]"
          >
            <MessageSquare className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <a
            href={mailUrl}
            className="btn-press inline-flex items-center gap-2 border border-[#B08D57]/60 px-5 py-3 text-sm text-[#F6EEE1] hover:border-[#B08D57]"
          >
            <Mail className="h-4 w-4 text-[#B08D57]" />
            Open in Email
          </a>
          <a
            href={BRAND.phoneHref}
            className="btn-press inline-flex items-center gap-2 border border-[#F6EEE1]/25 px-5 py-3 text-sm text-[#F6EEE1] hover:border-[#F6EEE1]"
          >
            <Phone className="h-4 w-4 text-[#B08D57]" />
            Call {BRAND.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedRecord(null);
            setForm((prev) => ({ ...prev, fullName: '', phone: '', email: '', message: '', consent: false }));
          }}
          className="mt-6 text-xs tracking-[0.08em] text-[#C8C1B4] underline underline-offset-4 hover:text-[#B08D57] cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Enquiry Intent Selector */}
      <div role="radiogroup" aria-label="Enquiry type" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {INTENT_OPTIONS.map((option) => {
          const active = form.intent === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setForm((prev) => ({ ...prev, intent: option.value }))}
              className={`btn-press border px-3 py-2.5 text-xs sm:text-sm tracking-[0.01em] text-center cursor-pointer ${
                active
                  ? 'border-[#B08D57] bg-[#B08D57] font-medium text-[#141311]'
                  : 'border-[#B08D57]/35 bg-[#1D1B18] text-[#F6EEE1] hover:border-[#B08D57]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-[#A63A2B] bg-[#A63A2B]/15 p-3 text-sm text-[#F6EEE1]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A63A2B]" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs tracking-[0.08em] text-[#C8C1B4] uppercase mb-2">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-name' : undefined}
            placeholder="e.g. Rajesh Kulkarni"
            className="w-full border border-[#B08D57]/35 bg-[#1D1B18] px-4 py-3 text-sm text-[#F6EEE1] placeholder:text-[#A39D91] focus:border-[#B08D57] focus:outline-none"
          />
          {errors.fullName && (
            <p id="err-name" className="mt-1.5 text-xs text-[#e07b6c]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs tracking-[0.08em] text-[#C8C1B4] uppercase mb-2">
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            placeholder="+91 98XXX XXXXX"
            className="w-full border border-[#B08D57]/35 bg-[#1D1B18] px-4 py-3 text-sm text-[#F6EEE1] placeholder:text-[#A39D91] focus:border-[#B08D57] focus:outline-none"
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1.5 text-xs text-[#e07b6c]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-email" className="block text-xs tracking-[0.08em] text-[#C8C1B4] uppercase mb-2">
            Email Address *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            placeholder="name@example.com"
            className="w-full border border-[#B08D57]/35 bg-[#1D1B18] px-4 py-3 text-sm text-[#F6EEE1] placeholder:text-[#A39D91] focus:border-[#B08D57] focus:outline-none"
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-xs text-[#e07b6c]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-project" className="block text-xs tracking-[0.08em] text-[#C8C1B4] uppercase mb-2">
            Interested Project *
          </label>
          <select
            id="enquiry-project"
            name="projectSlug"
            value={form.projectSlug}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, projectSlug: e.target.value }));
              if (errors.projectSlug) setErrors((prev) => ({ ...prev, projectSlug: undefined }));
            }}
            aria-invalid={Boolean(errors.projectSlug)}
            className="w-full border border-[#B08D57]/35 bg-[#1D1B18] px-4 py-3 text-sm text-[#F6EEE1] focus:border-[#B08D57] focus:outline-none"
          >
            <option value="portfolio-general">All Developments / Portfolio Guidance</option>
            {PROJECTS.map((project) => (
              <option key={project.slug} value={project.slug}>
                {project.name} — {project.location} ({project.configurations.join(', ')})
              </option>
            ))}
          </select>
          {errors.projectSlug && (
            <p className="mt-1.5 text-xs text-[#e07b6c]">{errors.projectSlug}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs tracking-[0.08em] text-[#C8C1B4] uppercase mb-2">
          Message (Optional)
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Preferred configuration (1, 2, 2.5 or 3 BHK), preferred callback time, or questions for our team."
          className="w-full border border-[#B08D57]/35 bg-[#1D1B18] px-4 py-3 text-sm text-[#F6EEE1] placeholder:text-[#A39D91] focus:border-[#B08D57] focus:outline-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#C8C1B4] cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, consent: e.target.checked }));
              if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            className="mt-0.5 h-4 w-4 accent-[#B08D57]"
          />
          <span>
            I authorize HUM Developers and its sales desk to contact me via phone, WhatsApp, or email
            regarding residential developments.
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-[#e07b6c]">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-press w-full bg-[#F5F1E8] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#141311] hover:bg-[#B08D57] hover:text-[#141311] disabled:opacity-60 cursor-pointer"
      >
        {submitting ? 'Preparing Request...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
