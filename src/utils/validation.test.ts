import { describe, expect, it } from 'vitest';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateEnquiry,
  type EnquiryPayload,
} from './validation';

const validPayload: EnquiryPayload = {
  fullName: 'Aarav Mehta',
  phone: '+91 98200 12345',
  email: 'aarav.mehta@example.com',
  projectSlug: 'hm-gs-heights',
  intent: 'site-visit',
  message: 'Interested in 2 BHK configurations.',
  consent: true,
};

describe('validateEnquiry', () => {
  it('accepts a valid homebuyer enquiry', () => {
    expect(validateEnquiry(validPayload)).toEqual({});
  });

  it('rejects missing name, invalid phone, invalid email, missing project, and unchecked consent', () => {
    const errors = validateEnquiry({
      fullName: 'A',
      phone: '12345',
      email: 'not-an-email',
      projectSlug: '',
      intent: 'callback',
      message: '',
      consent: false,
    });
    expect(errors.fullName).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.projectSlug).toBeDefined();
    expect(errors.consent).toBeDefined();
  });
});

describe('handoff link builders', () => {
  it('builds a clean WhatsApp prefill link for HM Emerald Heights', () => {
    const url = buildWhatsAppUrl('HM Emerald Heights', 'site-visit', 'Priya');
    expect(url).toContain('https://wa.me/919372090514?text=');
    expect(decodeURIComponent(url)).toContain('HM Emerald Heights');
    expect(decodeURIComponent(url)).toContain('Priya');
  });

  it('builds a properly encoded mailto link', () => {
    const url = buildMailtoUrl(validPayload, 'HM GS Heights');
    expect(url.startsWith('mailto:info@mumbai-sales-office.com?subject=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('HM GS Heights');
  });
});
