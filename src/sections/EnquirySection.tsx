import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { MagneticWrap } from '../components/MagneticButton';
import { BRAND } from '../data/brand';
import { buildWhatsAppUrl } from '../utils/validation';

export function EnquirySection() {
  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-[#141311] text-[#F6EEE1]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Closing Headline & Direct Conversion Channels */}
          <div data-reveal className="lg:col-span-5 space-y-8">
            <div>
              <h2
                id="enquiry-heading"
                className="font-display text-4xl sm:text-5xl leading-[1.08] tracking-[-0.02em] text-[#F6EEE1]"
              >
                Let&apos;s Find the Right Place for Your Next Chapter.
              </h2>
              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#C8C1B4]">
                Explore our residential developments or connect with our team to discover your next
                home.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticWrap>
                <Link
                  to="/developments"
                  className="btn-press group inline-flex items-center gap-2 border border-[#B08D57]/60 px-5 py-3 text-sm text-[#F6EEE1] hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#141311]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="arrow-shift h-4 w-4" />
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <a
                  href={buildWhatsAppUrl('HUM Developers Residential Portfolio', 'site-visit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2 bg-[#B08D57] px-5 py-3 text-sm font-medium text-[#141311] hover:bg-[#c5a16a]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Sales Desk</span>
                </a>
              </MagneticWrap>
            </div>

            <div className="border-t border-[#B08D57]/25 pt-6 space-y-4">
              <a
                href={BRAND.phoneHref}
                className="flex items-center justify-between border border-[#B08D57]/25 bg-[#1D1B18] px-5 py-4 hover:border-[#B08D57] transition-colors duration-200"
              >
                <span className="flex items-center gap-3 text-sm text-[#C8C1B4]">
                  <Phone className="h-4 w-4 text-[#B08D57]" />
                  <span>Direct Call</span>
                </span>
                <span className="font-medium text-[#F6EEE1] tabular-nums">
                  {BRAND.phoneDisplay}
                </span>
              </a>

              <a
                href={BRAND.emailHref}
                className="flex items-center justify-between border border-[#B08D57]/25 bg-[#1D1B18] px-5 py-4 hover:border-[#B08D57] transition-colors duration-200"
              >
                <span className="flex items-center gap-3 text-sm text-[#C8C1B4]">
                  <Mail className="h-4 w-4 text-[#B08D57]" />
                  <span>Email Desk</span>
                </span>
                <span className="text-sm font-medium text-[#F6EEE1] break-all">
                  {BRAND.email}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div
            data-reveal
            className="lg:col-span-7 border border-[#B08D57]/35 bg-[#191714] p-6 sm:p-10"
          >
            <h3 className="font-display text-2xl text-[#F6EEE1] mb-6">
              Connect With HUM Developers
            </h3>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
