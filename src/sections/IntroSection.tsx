import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Layers, Box } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const ArchitecturalMassingCanvas = lazy(() =>
  import('../components/ArchitecturalMassingCanvas').then((m) => ({
    default: m.ArchitecturalMassingCanvas,
  }))
);

export function IntroSection() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'towers' | 'massing'>('towers');

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const layers = stage.querySelectorAll<HTMLElement>('[data-tower-layer]');

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: '+=180%',
        pin: true,
        scrub: 0.45,
        onUpdate: (self) => {
          const total = PROJECTS.length;
          const idx = Math.min(total - 1, Math.floor(self.progress * total));
          setActiveIndex(idx);

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(0.08, self.progress)})`;
          }

          layers.forEach((layer, layerIdx) => {
            if (layerIdx === 0) return;
            const threshold = layerIdx / total;
            const localProgress = Math.max(
              0,
              Math.min(1, (self.progress - threshold + 0.14) / 0.22)
            );
            const rightY = localProgress * 100;
            const leftY = localProgress <= 0 ? 0 : Math.min(100, rightY + 8);
            layer.style.clipPath = `polygon(0 0, 100% 0, 100% ${rightY.toFixed(2)}%, 0 ${leftY.toFixed(2)}%)`;
            const img = layer.querySelector<HTMLElement>('img');
            if (img) {
              const scale = 1.07 - localProgress * 0.07;
              img.style.transform = `scale(${scale.toFixed(3)})`;
            }
          });
        },
      });
      pinTriggerRef.current = st;

      return () => {
        pinTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleSelectTower = (idx: number) => {
    setViewMode('towers');
    const st = pinTriggerRef.current;
    if (st) {
      const targetProgress = Math.min(0.96, (idx + 0.35) / PROJECTS.length);
      const y = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      setActiveIndex(idx);
    }
  };

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="bg-[#F5F1E8] text-[#141311] border-b border-[#D9D1C2]"
    >
      {/* Top Fold Band matching Approved Comp 3 */}
      <div className="mx-auto max-w-[1440px] px-5 pt-10 sm:px-8 lg:px-14 lg:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2
              id="intro-heading"
              className="font-display text-3xl sm:text-4xl leading-[1.15] tracking-[-0.015em] text-[#141311]"
            >
              An Approach Built on Trust.
              <span className="block text-[#59544D] mt-1">
                A Legacy Built on Quality.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 overflow-hidden border border-[#141311]/15">
            <div className="sm:col-span-5 flex items-center justify-center bg-[#141311] px-6 py-4 text-center text-sm tracking-[0.04em] text-[#F6EEE1]">
              Kandivali West · Borivali West
            </div>
            <div className="sm:col-span-7 h-32 sm:h-40 overflow-hidden bg-[#EBE4D5]">
              <img
                src="/images/plates/presence-strip-preview.png"
                alt="Contemporary stone residential facade crown in Mumbai Western Suburbs"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Architectural Tower Showcase (Desktop Scroll Sequence / Interactive Mobile Stage) */}
      <div
        ref={stageRef}
        className="border-t border-[#D9D1C2] bg-[#F5F1E8] lg:min-h-screen lg:flex lg:items-center"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Narrative + Interactive / Scroll-Synced Tower Index */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-base sm:text-lg leading-[1.65] text-[#141311]">
                  HUM Developers is an established Mumbai real estate development group dedicated to
                  crafting residential addresses that stand the test of daily family life across the
                  Western Suburbs.
                </p>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#4B4740]">
                  From structural foundations to quiet residential lanes in Kandivali West and
                  Borivali West, every building is planned for generational permanence.
                </p>
              </div>

              {/* Scroll-linked / Clickable Tower Directory */}
              <div className="relative pl-5">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-px bg-[#D9D1C2]"
                >
                  <span
                    ref={progressBarRef}
                    style={{ transformOrigin: 'top', transform: 'scaleY(0.25)' }}
                    className="block h-full w-full bg-[#B08D57]"
                  />
                </div>

                <div className="divide-y divide-[#D9D1C2] border-y border-[#D9D1C2]">
                  {PROJECTS.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => handleSelectTower(idx)}
                        className={`w-full py-3.5 text-left transition-colors duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                          isActive ? 'text-[#141311]' : 'text-[#59544D] hover:text-[#141311]'
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isActive ? 'text-[#735830] font-medium' : 'text-[#59544D]'
                            }`}
                          >
                            {project.indexNumber}
                          </span>
                          <span
                            className={`font-display text-xl ${
                              isActive ? 'underline decoration-[#B08D57] underline-offset-4' : ''
                            }`}
                          >
                            {project.name}
                          </span>
                        </span>
                        <span className="text-xs text-[#59544D] shrink-0">{project.location}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#141311] link-underline hover:text-[#735830]"
                >
                  <span>About HUM Developers</span>
                  <ArrowRight className="arrow-shift h-4 w-4 text-[#735830]" />
                </Link>

                <div className="inline-flex border border-[#141311]/20 bg-[#EBE4D5]/60">
                  <button
                    type="button"
                    onClick={() => setViewMode('towers')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer ${
                      viewMode === 'towers'
                        ? 'bg-[#141311] text-[#F6EEE1]'
                        : 'text-[#4B4740] hover:text-[#141311]'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Tower Plates</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('massing')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer ${
                      viewMode === 'massing'
                        ? 'bg-[#141311] text-[#F6EEE1]'
                        : 'text-[#4B4740] hover:text-[#141311]'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>3D Study</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Both views stay mounted when toggled so GSAP ScrollTrigger layer refs never detach */}
            <div className="lg:col-span-7 relative">
              {viewMode === 'massing' && (
                <div className="h-[420px] sm:h-[520px] lg:h-[620px]">
                  <Suspense
                    fallback={
                      <div className="flex h-full w-full items-center justify-center border border-[#B08D57]/30 bg-[#141311] text-xs tracking-[0.14em] text-[#C8C1B4] uppercase">
                        Loading Architectural Study...
                      </div>
                    }
                  >
                    <ArchitecturalMassingCanvas />
                  </Suspense>
                </div>
              )}

              <div
                data-cursor-label="View Project"
                className={`relative h-[420px] sm:h-[520px] lg:h-[620px] overflow-hidden border border-[#141311]/20 bg-[#141311] ${
                  viewMode === 'massing' ? 'hidden' : 'block'
                }`}
              >
                {PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  const desktopClipEnabled = !reduceMotion;
                  return (
                    <div
                      key={project.slug}
                      data-tower-layer
                      style={{
                        zIndex: idx + 1,
                        opacity: isActive || idx === 0 ? 1 : 0,
                        transition: 'opacity 220ms cubic-bezier(0.23, 1, 0.32, 1)',
                      }}
                      className={`absolute inset-0 overflow-hidden ${
                        desktopClipEnabled ? 'lg:!opacity-100' : ''
                      } ${
                        desktopClipEnabled && idx > 0
                          ? 'lg:[clip-path:polygon(0_0,100%_0,100%_0%,0_0%)]'
                          : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover object-[50%_28%]"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141311]/90 via-[#141311]/20 to-transparent" />
                    </div>
                  );
                })}

                {/* Coordinated Architectural Overlay Caption */}
                <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3 border-t border-[#B08D57]/40 bg-[#141311]/90 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
                  <div>
                    <span className="font-mono text-xs text-[#B08D57] tabular-nums">
                      {activeProject.indexNumber} · {activeProject.location}, {activeProject.city}
                    </span>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#F6EEE1]">
                      {activeProject.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#C8C1B4] tabular-nums">
                      Configurations: {activeProject.configurations.join(' · ')}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${activeProject.slug}`}
                    className="btn-press group inline-flex items-center gap-2 bg-[#F5F1E8] px-5 py-2.5 text-xs font-medium text-[#141311] hover:bg-[#B08D57] shrink-0"
                  >
                    <span>Explore Development</span>
                    <ArrowRight className="arrow-shift h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
