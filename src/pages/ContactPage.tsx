import { SeoHead } from '../components/SeoHead';
import { EnquirySection } from '../sections/EnquirySection';

export default function ContactPage() {
  return (
    <div>
      <SeoHead
        title="Contact & Site Visit | HUM Developers Mumbai"
        description="Schedule a site visit or request a callback with HUM Developers at +91 9372090514 or info@mumbai-sales-office.com."
        canonicalPath="/contact"
      />

      <section className="bg-[#141311] pt-36 pb-6 text-[#F6EEE1] border-b border-[#B08D57]/25">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em]">
            Connect With Our Team.
          </h1>
          <p className="mt-4 max-w-[52ch] text-base text-[#C8C1B4]">
            Speak directly with our Mumbai sales office to explore developments across Kandivali
            West and Borivali West or schedule a private site walkthrough.
          </p>
        </div>
      </section>

      <EnquirySection />
    </div>
  );
}
