import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND } from '../data/brand';
import { isDesktopPointerViewport, prefersReducedMotion } from '../animations/motion';

gsap.registerPlugin(ScrollTrigger);

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const wm = watermarkRef.current;
    if (!el || !wm || prefersReducedMotion() || !isDesktopPointerViewport()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wm,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="trust-heading"
      className="relative overflow-hidden bg-[#F5F1E8] text-[#141311] border-b border-[#D9D1C2]"
    >
      {/* Subtle architectural display drift */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute right-8 top-6 font-display text-[13rem] leading-none tracking-[-0.04em] text-[#141311]/[0.04] tabular-nums"
      >
        500+
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 gap-8 border-b border-[#D9D1C2] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="trust-heading"
              className="font-display text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] text-[#141311]"
            >
              More Than Developments. A Community of 500+ Families.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[54ch] text-base leading-relaxed text-[#4B4740]">
              Trust in residential real estate is earned slowly—through transparent guidance before
              purchase, dependable construction on site, and responsive stewardship after families
              receive their keys. More than 500 households form the living foundation of HUM
              Developers.
            </p>
          </div>
        </div>

        {/* Verified homeowner stories when provided, or three factual stewardship pillars */}
        {BRAND.verifiedTestimonials.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BRAND.verifiedTestimonials.map((item) => (
              <blockquote
                key={item.residentName}
                className="border-t-2 border-[#B08D57] pt-6"
              >
                <p className="text-base leading-relaxed text-[#141311]">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 text-xs tracking-[0.08em] text-[#59544D] uppercase">
                  {item.residentName} — {item.development}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-[#141311]/25 pt-6">
              <h3 className="font-display text-xl text-[#141311]">Direct Developer Guidance</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B4740]">
                Connect directly with our Mumbai sales desk for verified configuration availability,
                site walkthroughs, and official project documentation.
              </p>
            </div>
            <div className="border-t border-[#141311]/25 pt-6">
              <h3 className="font-display text-xl text-[#141311]">Multi-Generational Living</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B4740]">
                From compact 1 BHK starter residences to generous 2.5 and 3 BHK family homes, each
                development respects how households evolve over time.
              </p>
            </div>
            <div className="border-t border-[#141311]/25 pt-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl text-[#141311]">Guided Site Visits</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B4740]">
                  Experience the neighbourhoods, surrounding lanes, and architectural scale in
                  person with our team in Kandivali West or Borivali West.
                </p>
              </div>
              <Link
                to="/contact"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#141311] link-underline hover:text-[#735830]"
              >
                <span>Arrange a Visit</span>
                <ArrowRight className="arrow-shift h-4 w-4 text-[#735830]" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
