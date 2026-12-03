import { BRAND } from '../data/brand';

export type EnquiryIntent = 'callback' | 'site-visit' | 'project-info';

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  projectSlug: string;
  intent: EnquiryIntent;
  message: string;
  consent: boolean;
}

export interface EnquiryErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  projectSlug?: string;
  consent?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function validateEnquiry(payload: EnquiryPayload): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const trimmedName = payload.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = payload.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-to-15 digit phone or WhatsApp number.';
  }

  const trimmedEmail = payload.email.trim();
  if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.projectSlug.trim()) {
    errors.projectSlug = 'Please choose an option or development.';
  }

  if (!payload.consent) {
    errors.consent = 'Please confirm consent so our sales office can contact you.';
  }

  return errors;
}

export function buildWhatsAppUrl(
  projectName: string,
  intent: EnquiryIntent = 'site-visit',
  senderName?: string
): string {
  const actionLabel =
    intent === 'site-visit'
      ? 'schedule a site visit'
      : intent === 'callback'
        ? 'request a callback'
        : 'request details';
  const greeting = senderName ? `Hello HUM Developers, I am ${senderName.trim()}.` : 'Hello HUM Developers,';
  const text = `${greeting} I would like to ${actionLabel} regarding ${projectName}.`;
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(payload: EnquiryPayload, projectName: string): string {
  const subject = `[HUM Developers Enquiry] ${payload.intent.toUpperCase()} — ${projectName}`;
  const body = [
    `Name: ${payload.fullName.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Enquiry Type: ${payload.intent}`,
    `Interested Development: ${projectName}`,
    payload.message.trim() ? `Message: ${payload.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
