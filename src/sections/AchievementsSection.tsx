import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS } from '../data/brand';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const valueRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const ruleRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rect = el.getBoundingClientRect();
      const state = { progress: 0 };

      if (bgRef.current && window.innerWidth >= 1024) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.07, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (rect.top <= window.innerHeight * 0.92) return;

      const ruleDelays = [0, 0.045, 0.085];

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(state, {
            progress: 1,
            duration: 0.72,
            ease: 'power3.out',
            onUpdate: () => {
              ACHIEVEMENTS.forEach((item, idx) => {
                const node = valueRefs.current[idx];
                if (node) {
                  node.textContent = String(
                    Math.round(item.target * (0.5 + 0.5 * state.progress))
                  );
                }
              });
            },
            onComplete: () => {
              ACHIEVEMENTS.forEach((item, idx) => {
                const node = valueRefs.current[idx];
                if (node) node.textContent = String(item.target);
              });
            },
          });

          ruleRefs.current.forEach((rule, idx) => {
            if (!rule) return;
            gsap.fromTo(
              rule,
              { scaleX: 0.25 },
              {
                scaleX: 1,
                duration: 0.58,
                delay: ruleDelays[idx] ?? 0.085,
                ease: 'power3.out',
                clearProps: 'transform',
              }
            );
          });
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Company Achievements"
      className="relative overflow-hidden bg-[#141311] text-[#F6EEE1] border-b border-[#B08D57]/30"
    >
      {/* Subtle architectural elevation depth backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/plates/presence-strip-preview.png"
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.09]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#141311]/75" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 divide-y divide-[#B08D57]/30 md:grid-cols-3 md:divide-x md:divide-y-0">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.id}
              className="py-8 first:pt-0 last:pb-0 md:px-10 md:py-2 md:first:pl-0 md:last:pr-0"
            >
              <div className="font-display text-6xl sm:text-7xl leading-none tracking-[-0.03em] text-[#F6EEE1] tabular-nums">
                <span
                  ref={(node) => {
                    valueRefs.current[idx] = node;
                  }}
                >
                  {item.target}
                </span>
                <span className="text-[#B08D57]">{item.suffix}</span>
              </div>
              <span
                ref={(node) => {
                  ruleRefs.current[idx] = node;
                }}
                aria-hidden="true"
                style={{ transformOrigin: 'left' }}
                className="mt-4 block h-px w-14 bg-[#B08D57]"
              />
              <h3 className="mt-4 text-lg font-medium tracking-[0.01em] text-[#F6EEE1]">
                {item.label}
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-[#C8C1B4]">
                {item.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
