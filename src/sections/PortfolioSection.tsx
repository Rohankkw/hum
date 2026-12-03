import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';
import { MagneticWrap } from '../components/MagneticButton';
import { PROJECTS, type ProjectEntry } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

function ProjectSpecStrip({ project }: { project: ProjectEntry }) {
  return (
    <div className="mt-6 border-y border-[#D9D1C2] divide-y divide-[#D9D1C2] text-sm">
      <div className="flex items-center justify-between py-3">
        <span className="text-xs tracking-[0.12em] text-[#59544D] uppercase">Location</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-[#141311]">
          <MapPin className="h-3.5 w-3.5 text-[#735830]" />
          {project.location}, {project.city}
        </span>
      </div>
      <div className="flex items-center justify-between py-3">
        <span className="text-xs tracking-[0.12em] text-[#59544D] uppercase">Configurations</span>
        <span className="font-medium text-[#141311] tabular-nums">
          {project.configurations.join(' · ')}
        </span>
      </div>
    </div>
  );
}

function ProjectActions({ project }: { project: ProjectEntry }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-6">
      <MagneticWrap>
        <Link
          to={`/projects/${project.slug}`}
          className="btn-press group inline-flex items-center gap-2.5 bg-[#141311] px-6 py-3 text-sm font-medium text-[#F5F1E8] hover:bg-[#B08D57] hover:text-[#141311]"
        >
          <span>Explore Project</span>
          <ArrowRight className="arrow-shift h-4 w-4" />
        </Link>
      </MagneticWrap>

      {project.officialMicrositeUrl && (
        <a
          href={project.officialMicrositeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-[#141311] link-underline hover:text-[#735830]"
        >
          <span>Official Microsite</span>
          <ArrowUpRight className="h-4 w-4 text-[#735830]" />
        </a>
      )}
    </div>
  );
}

export function PortfolioSection() {
  const reduceMotion = useReducedMotion();
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const wrapper = galleryRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const totalSlides = PROJECTS.length;

      const tween = gsap.to(track, {
        xPercent: -((totalSlides - 1) / totalSlides) * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${window.innerWidth * (totalSlides - 1) * 0.85}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollTriggerRef.current = self;
            const current = Math.min(totalSlides - 1, Math.round(self.progress * (totalSlides - 1)));
            setActiveSlide(current);
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
          },
        },
      });

      // Inner image parallax scrubbed against the horizontal containerAnimation
      const slides = track.querySelectorAll<HTMLElement>('[data-h-slide]');
      slides.forEach((slide) => {
        const innerImg = slide.querySelector<HTMLElement>('[data-h-parallax]');
        if (!innerImg) return;
        gsap.fromTo(
          innerImg,
          { xPercent: -4, scale: 1.05 },
          {
            xPercent: 4,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      return () => {
        scrollTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [reduceMotion]);

  const jumpToSlide = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetScroll = st.start + ((st.end - st.start) * idx) / (PROJECTS.length - 1);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      id="developments"
      aria-labelledby="portfolio-heading"
      className="bg-[#F5F1E8] text-[#141311] border-b border-[#D9D1C2]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-8 lg:px-14 lg:pt-24 lg:pb-12">
        <div className="grid grid-cols-1 gap-6 border-b border-[#D9D1C2] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="portfolio-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.02em] text-[#141311]"
            >
              Spaces Designed for Better Living.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <p className="max-w-[44ch] text-base leading-relaxed text-[#4B4740] lg:text-right">
              A collection of residential developments thoughtfully positioned across Mumbai&apos;s
              growing neighbourhoods.
            </p>
            <Link
              to="/developments"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#141311] link-underline hover:text-[#735830]"
            >
              <span>View Complete Portfolio</span>
              <ArrowRight className="arrow-shift h-4 w-4 text-[#735830]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop: Full-Screen Horizontal Scroll-Controlled Portfolio Gallery (skipped under reduced motion) */}
      {!reduceMotion && (
        <div
          ref={galleryRef}
          className="hidden lg:block relative h-screen overflow-hidden bg-[#F5F1E8]"
        >
        {/* Top Interactive Progress & Slide Navigation Bar */}
        <div className="absolute inset-x-0 top-20 z-20 border-b border-[#D9D1C2] bg-[#F5F1E8]/95">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-14 py-3">
            <div className="flex items-center gap-6">
              {PROJECTS.map((project, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    className={`inline-flex items-baseline gap-2 text-xs tracking-[0.06em] transition-colors duration-200 cursor-pointer ${
                      isCurrent ? 'text-[#141311] font-medium' : 'text-[#59544D] hover:text-[#141311]'
                    }`}
                  >
                    <span className="font-mono text-[#735830]">{project.indexNumber}</span>
                    <span>{project.name}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs text-[#59544D] tabular-nums">
              {String(activeSlide + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
          <div className="h-[2px] w-full bg-[#D9D1C2]">
            <span
              ref={progressRef}
              style={{ transformOrigin: 'left', transform: 'scaleX(0.25)' }}
              className="block h-full w-full bg-[#B08D57]"
            />
          </div>
        </div>

        {/* 400vw Horizontal Track */}
        <div
          ref={trackRef}
          style={{ width: `${PROJECTS.length * 100}vw` }}
          className="flex h-full pt-32"
        >
          {PROJECTS.map((project, idx) => (
            <article
              key={project.slug}
              data-h-slide
              className="w-screen shrink-0 flex items-center px-14 pb-10"
            >
              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-12">
                <Link
                  to={`/projects/${project.slug}`}
                  data-cursor-label="Explore Project"
                  className={`plate-card col-span-7 block overflow-hidden border border-[#141311]/15 bg-[#141311] ${
                    idx % 2 === 1 ? 'order-2' : ''
                  }`}
                >
                  <div className="h-[64vh] max-h-[600px] overflow-hidden">
                    <div
                      data-h-parallax
                      className="relative -left-[4%] h-full w-[108%] overflow-hidden"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="plate-zoom h-full w-full object-cover object-[50%_24%]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </Link>

                <div className={`col-span-5 ${idx % 2 === 1 ? 'order-1' : ''}`}>
                  <h3 className="font-display text-5xl leading-[1.08] text-[#141311]">
                    {project.name}
                  </h3>
                  <p className="mt-5 max-w-[44ch] text-base leading-[1.7] text-[#4B4740]">
                    {project.overview}
                  </p>
                  <ProjectSpecStrip project={project} />
                  <ProjectActions project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
        </div>
      )}

      {/* Mobile, Tablet & Reduced Motion: Vertical Architectural Gallery */}
      <div className={`${reduceMotion ? 'block' : 'lg:hidden'} mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 space-y-16`}>
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="border-b border-[#D9D1C2] pb-14 last:border-b-0 last:pb-0"
          >
            <Link to={`/projects/${project.slug}`} className="plate-card block">
              <ArchitecturalPlate
                src={project.image}
                alt={project.imageAlt}
                aspectClass="aspect-[4/3]"
                objectPositionClass="object-[50%_25%]"
              />
            </Link>
            <h3 className="mt-6 font-display text-3xl text-[#141311]">{project.name}</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4B4740]">{project.overview}</p>
            <ProjectSpecStrip project={project} />
            <ProjectActions project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
