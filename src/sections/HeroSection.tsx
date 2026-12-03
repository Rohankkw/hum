import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DraftingRuler } from '../components/DraftingRuler';
import { MagneticWrap } from '../components/MagneticButton';
import { BRAND } from '../data/brand';
import { prefersReducedMotion } from '../animations/motion';

gsap.registerPlugin(ScrollTrigger);

const HERO_BAYS = [
  {
    slug: 'hum-gs-heights',
    name: 'HUM GS Heights',
    location: 'Kandivali West',
    image: '/images/plates/tower-bay-1.png',
    alt: 'HUM GS Heights architectural dusk tower visualization',
    shutterClass: 'hero-shutter-1',
    shift: 3.5,
    scaleEnd: 1.04,
  },
  {
    slug: 'hum-emerald-heights',
    name: 'HUM Emerald Heights',
    location: 'Kandivali West',
    image: '/images/plates/tower-bay-2.png',
    alt: 'HUM Emerald Heights architectural twilight tower visualization',
    shutterClass: 'hero-shutter-2',
    shift: 6.5,
    scaleEnd: 1.07,
  },
  {
    slug: 'hum-gagansagar',
    name: 'HUM Gagansagar',
    location: 'Borivali West',
    image: '/images/plates/tower-bay-3.png',
    alt: 'HUM Gagansagar golden-hour architectural tower visualization',
    shutterClass: 'hero-shutter-3',
    shift: 4.5,
    scaleEnd: 1.05,
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      // Scroll-controlled hero exit: layered bay parallax + subtle zoom + curtain recession
      const bays = el.querySelectorAll<HTMLElement>('[data-hero-parallax]');
      bays.forEach((wrap, idx) => {
        const cfg = HERO_BAYS[idx];
        if (!cfg) return;
        gsap.fromTo(
          wrap,
          { yPercent: -cfg.shift, scale: 1 },
          {
            yPercent: cfg.shift,
            scale: cfg.scaleEnd,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      const curtain = el.querySelector<HTMLElement>('[data-hero-curtain]');
      if (curtain) {
        gsap.to(curtain, {
          yPercent: -8,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const ruler = el.querySelector<HTMLElement>('[data-hero-ruler]');
      if (ruler) {
        gsap.to(ruler, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      aria-label="HUM Developers Overview"
      className="relative overflow-hidden bg-[#141311] pt-20 text-[#F6EEE1] border-b-2 border-[#B08D57]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col lg:h-[calc(92vh-5rem)] lg:min-h-[600px] lg:max-h-[780px] lg:flex-row">
        {/* Left Drafting Ruler */}
        <div data-hero-ruler className="hidden md:flex">
          <DraftingRuler />
        </div>

        {/* Left 47%: Architectural Curtain & Primary Thesis */}
        <div
          data-hero-curtain
          className="relative flex flex-col justify-between px-5 py-12 sm:px-8 lg:w-[47%] lg:py-14 lg:pl-14 lg:pr-10"
        >
          <div className="my-auto">
            <h1 className="hero-enter hero-enter-1 font-display text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[1.03] tracking-[-0.02em] text-[#F6EEE1]">
              {BRAND.tagline}
            </h1>

            <p className="hero-enter hero-enter-2 mt-6 max-w-[44ch] text-[16px] sm:text-[17px] leading-[1.55] text-[#F2F2EC]/88">
              {BRAND.heroSupport}
            </p>

            <div className="hero-enter hero-enter-3 mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollToSection('developments')}
                  className="btn-press group inline-flex items-center gap-2.5 bg-[#F5F1E8] px-6 py-3.5 text-sm font-medium tracking-[0.01em] text-[#141311] hover:bg-[#B08D57] cursor-pointer"
                >
                  <span>Explore Our Developments</span>
                  <ArrowRight className="arrow-shift h-4 w-4" />
                </button>
              </MagneticWrap>

              <button
                type="button"
                onClick={() => scrollToSection('introduction')}
                className="link-underline text-sm tracking-[0.01em] text-[#F6EEE1]/90 hover:text-[#B08D57] cursor-pointer"
              >
                Discover HUM Developers
              </button>
            </div>
          </div>

          {/* Inline Tabular Portfolio Index + Subtle Scroll Cue */}
          <div className="hero-enter hero-enter-4 mt-10 flex items-end justify-between gap-4 border-t border-[#B08D57]/35 pt-5">
            <p className="tabular-nums text-[13px] sm:text-[15px] tracking-[0.02em] text-[#E9E7E1]">
              <span>20+ Years</span>
              <span className="mx-3 text-[#B08D57]">/</span>
              <span>4 Developments</span>
              <span className="mx-3 text-[#B08D57]">/</span>
              <span>500+ Families</span>
            </p>

            <button
              type="button"
              onClick={() => scrollToSection('introduction')}
              aria-label="Scroll to architectural tower showcase"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-[#B08D57] uppercase hover:text-[#F6EEE1] transition-colors duration-200 cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right 53%: Three Bronze-Mullioned Tower Elevation Bays */}
        <div className="grid grid-cols-3 gap-2.5 px-5 pb-10 sm:px-8 lg:w-[53%] lg:gap-3 lg:px-0 lg:py-0 lg:pl-2">
          {HERO_BAYS.map((bay) => (
            <Link
              key={bay.slug}
              to={`/projects/${bay.slug}`}
              data-cursor-label="Inspect Tower"
              aria-label={`Explore ${bay.name} in ${bay.location}`}
              className={`plate-card hero-shutter ${bay.shutterClass} group relative block h-64 sm:h-80 lg:h-full overflow-hidden border-l border-[#B08D57]/40 bg-[#1D1B18]`}
            >
              <div data-hero-parallax className="relative -top-[7%] h-[114%] w-full overflow-hidden">
                <img
                  src={bay.image}
                  alt={bay.alt}
                  className="plate-zoom h-full w-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="bay-caption pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 border-t border-[#B08D57]/40 bg-[#141311]/90 px-3.5 py-3">
                <span className="block font-display text-sm text-[#F6EEE1]">{bay.name}</span>
                <span className="block text-[11px] tracking-[0.08em] text-[#B08D57] uppercase mt-0.5">
                  {bay.location}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
