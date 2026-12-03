import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { setupScrollReveal } from '../animations/motion';
import { AchievementsSection } from '../sections/AchievementsSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { JourneySection } from '../sections/JourneySection';
import { EnquirySection } from '../sections/EnquirySection';

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return setupScrollReveal(pageRef.current);
  }, []);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="About Us | HUM Developers — Mumbai Real Estate Development Group"
        description="Discover HUM Developers: 20+ years of residential development experience in Mumbai, 4 projects across Kandivali West and Borivali West, and 500+ happy families."
        canonicalPath="/about"
      />

      <section className="bg-[#141311] pt-36 pb-20 text-[#F6EEE1] border-b border-[#B08D57]/35">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em] max-w-[18ch]">
            An Approach Built on Trust. A Legacy Built on Quality.
          </h1>
          <p className="mt-6 max-w-[58ch] text-base sm:text-lg leading-relaxed text-[#C8C1B4]">
            HUM Developers is an established Mumbai real estate development group focused on
            thoughtfully planned residential communities across the Western Suburbs. Our work
            unites structural reliability, functional home layouts, and long-term accountability to
            homeowners.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/developments"
              className="btn-press group inline-flex items-center gap-2 bg-[#F5F1E8] px-6 py-3 text-sm font-medium text-[#141311] hover:bg-[#B08D57]"
            >
              <span>Explore Our Developments</span>
              <ArrowRight className="arrow-shift h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="btn-press inline-flex items-center border border-[#B08D57]/60 px-6 py-3 text-sm text-[#F6EEE1] hover:border-[#B08D57]"
            >
              Connect With Us
            </Link>
          </div>
        </div>
      </section>

      <AchievementsSection />
      <PhilosophySection />
      <JourneySection />
      <EnquirySection />
    </div>
  );
}
