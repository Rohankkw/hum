import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const EASE_OUT_BEZIER = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT_BEZIER = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER_BEZIER = [0.32, 0.72, 0, 1] as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isDesktopPointerViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth >= 1024 &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

/**
 * Orchestrates scroll-triggered shutter clip-reveals on off-screen plates and
 * overscan desktop parallax using gsap.matchMedia() so desktop/reduced-motion changes
 * adapt dynamically and clean up automatically.
 */
export function setupScrollReveal(container: HTMLElement | null): () => void {
  if (!container) return () => {};

  const mm = gsap.matchMedia(container);

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('[data-clip-reveal]').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95) return;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 0 12% 0)' },
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'clipPath',
            }
          );
        },
      });
    });
  });

  mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('[data-parallax-wrap]').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  });

  return () => mm.revert();
}
