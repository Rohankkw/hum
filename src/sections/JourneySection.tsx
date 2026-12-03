import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_CHAPTERS } from '../data/journey';
import { prefersReducedMotion } from '../animations/motion';

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const spine = spineRef.current;
    if (!el || !spine || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0.12 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            end: 'bottom 80%',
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
      aria-labelledby="journey-heading"
      className="bg-[#141311] text-[#F6EEE1] border-b border-[#B08D57]/30"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2
              id="journey-heading"
              className="font-display text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] text-[#F6EEE1]"
            >
              A Steady Progression Built Across Generations.
            </h2>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#C8C1B4]">
              Over 20+ years in Mumbai&apos;s residential landscape, our growth has followed
              neighbourhood conviction rather than volume—deepening roots across Kandivali West and
              Borivali West one community at a time.
            </p>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative pl-7 sm:pl-10">
              {/* Scroll-drawn bronze timeline spine */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-px bg-[#B08D57]/20"
              />
              <span
                ref={spineRef}
                aria-hidden="true"
                style={{ transformOrigin: 'top' }}
                className="absolute left-0 top-0 bottom-0 w-px bg-[#B08D57]"
              />

              <ol className="space-y-12">
                {JOURNEY_CHAPTERS.map((chapter) => (
                  <li key={chapter.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] sm:-left-[45px] top-2.5 h-2.5 w-2.5 border border-[#B08D57] bg-[#141311]"
                    />
                    <h3 className="font-display text-2xl sm:text-3xl text-[#F6EEE1]">
                      {chapter.title}
                    </h3>
                    <p className="mt-1.5 text-xs tracking-[0.14em] text-[#B08D57] uppercase">
                      {chapter.chapterCode}
                      {chapter.verifiedDate ? ` · ${chapter.verifiedDate}` : ''}
                    </p>
                    <p className="mt-2.5 max-w-[56ch] text-[15px] leading-relaxed text-[#C8C1B4]">
                      {chapter.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
