import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SeoHead } from '../components/SeoHead';
import { setupScrollReveal } from '../animations/motion';
import { HeroSection } from '../sections/HeroSection';
import { IntroSection } from '../sections/IntroSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { PortfolioSection } from '../sections/PortfolioSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { LocationsSection } from '../sections/LocationsSection';
import { JourneySection } from '../sections/JourneySection';
import { TrustSection } from '../sections/TrustSection';
import { EnquirySection } from '../sections/EnquirySection';

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanup = setupScrollReveal(pageRef.current);
    ScrollTrigger.refresh();
    return cleanup;
  }, []);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="HUM Developers | Building Thoughtful Residential Communities in Mumbai"
        description="HUM Developers is a Mumbai real estate development group with 20+ years of experience, 4 residential projects across Kandivali West & Borivali West, and 500+ happy families."
        canonicalPath="/"
      />
      <HeroSection />
      <IntroSection />
      <AchievementsSection />
      <PortfolioSection />
      <PhilosophySection />
      <LocationsSection />
      <JourneySection />
      <TrustSection />
      <EnquirySection />
    </div>
  );
}
