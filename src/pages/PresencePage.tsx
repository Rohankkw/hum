import { SeoHead } from '../components/SeoHead';
import { LocationsSection } from '../sections/LocationsSection';
import { EnquirySection } from '../sections/EnquirySection';

export default function PresencePage() {
  return (
    <div>
      <SeoHead
        title="Our Presence | Kandivali West & Borivali West — HUM Developers"
        description="Explore HUM Developers' residential footprint across Kandivali West and Borivali West in Mumbai's Western Suburbs."
        canonicalPath="/presence"
      />

      <section className="bg-[#141311] pt-36 pb-16 text-[#F6EEE1] border-b border-[#B08D57]/35">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em]">
            Mumbai Western Suburbs Presence.
          </h1>
          <p className="mt-5 max-w-[56ch] text-base sm:text-lg leading-relaxed text-[#C8C1B4]">
            A focused geographical commitment across Kandivali West and Borivali West—building
            where families establish lasting roots.
          </p>
        </div>
      </section>

      <LocationsSection />
      <EnquirySection />
    </div>
  );
}
