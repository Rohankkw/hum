import { SeoHead } from '../components/SeoHead';
import { BRAND } from '../data/brand';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
}

export default function LegalPage({ kind }: LegalPageProps) {
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <section className="bg-[#F5F1E8] pt-36 pb-24 text-[#141311]">
      <SeoHead
        title={`${title} | HUM Developers`}
        description={`${title} for ${BRAND.name} (${BRAND.website}).`}
        canonicalPath={isPrivacy ? '/privacy-policy' : '/terms'}
      />
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h1 className="font-display text-4xl sm:text-5xl text-[#141311]">{title}</h1>
        <div className="mt-8 space-y-6 border-t border-[#D9D1C2] pt-8 text-[15px] leading-relaxed text-[#524E47]">
          {isPrivacy ? (
            <>
              <p>
                {BRAND.name} respects the privacy of prospective homebuyers, residents, and visitors
                accessing {BRAND.website}. Contact details submitted through our enquiry forms (name,
                phone number, email address, and project preference) are used solely to respond to
                your callback, brochure, or site-visit request.
              </p>
              <p>
                We do not sell or distribute visitor contact information to unaffiliated third
                parties. If you submit an enquiry via WhatsApp or email, communication is handled
                directly with our Mumbai sales desk at {BRAND.phoneDisplay} and {BRAND.email}.
              </p>
            </>
          ) : (
            <>
              <p>
                This website serves as the corporate portfolio presentation for {BRAND.name},
                highlighting residential developments in Kandivali West and Borivali West, Mumbai.
              </p>
              <p>
                Architectural visuals, exterior renders, and layout summaries shown on this site are
                indicative and artistic in nature. Official project specifications, area statements,
                MahaRERA registration particulars, and terms of allotment are governed strictly by
                statutory filings and formal documentation provided at the sales office.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
