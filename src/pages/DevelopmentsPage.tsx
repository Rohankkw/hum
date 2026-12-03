import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';
import { setupScrollReveal } from '../animations/motion';
import { PROJECTS } from '../data/projects';
import { EnquirySection } from '../sections/EnquirySection';

const LOCATION_FILTERS = ['All', 'Kandivali West', 'Borivali West'] as const;
const CONFIG_FILTERS = ['All', '1 BHK', '2 BHK', '2.5 BHK', '3 BHK'] as const;

export default function DevelopmentsPage() {
  const [locationFilter, setLocationFilter] = useState<(typeof LOCATION_FILTERS)[number]>('All');
  const [configFilter, setConfigFilter] = useState<(typeof CONFIG_FILTERS)[number]>('All');
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return setupScrollReveal(pageRef.current);
  }, [locationFilter, configFilter]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesLocation =
        locationFilter === 'All' || project.location === locationFilter;
      const matchesConfig =
        configFilter === 'All' || project.configurations.includes(configFilter);
      return matchesLocation && matchesConfig;
    });
  }, [locationFilter, configFilter]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Our Developments | HUM Developers Residential Portfolio in Mumbai"
        description="Explore HUM GS Heights, HUM Emerald Heights, HUM Gagansagar, and HUM Sapphire across Kandivali West and Borivali West, Mumbai."
        canonicalPath="/developments"
      />

      <section className="bg-[#141311] pt-36 pb-16 text-[#F6EEE1] border-b border-[#B08D57]/35">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em]">
            Spaces Designed for Better Living.
          </h1>
          <p className="mt-5 max-w-[56ch] text-base sm:text-lg leading-relaxed text-[#C8C1B4]">
            A unified portfolio of residential developments across Kandivali West and Borivali West,
            offering 1, 2, 2.5 &amp; 3 BHK homes backed by HUM Developers.
          </p>

          {/* Architectural Filter Strip */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#B08D57]/25 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.14em] text-[#B08D57] uppercase mb-3">
                Filter by Location
              </p>
              <div className="flex flex-wrap gap-2">
                {LOCATION_FILTERS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocationFilter(loc)}
                    className={`btn-press border px-4 py-2 text-xs sm:text-sm cursor-pointer ${
                      locationFilter === loc
                        ? 'border-[#B08D57] bg-[#B08D57] font-medium text-[#141311]'
                        : 'border-[#B08D57]/35 text-[#F6EEE1] hover:border-[#B08D57]'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.14em] text-[#B08D57] uppercase mb-3">
                Filter by Configuration
              </p>
              <div className="flex flex-wrap gap-2">
                {CONFIG_FILTERS.map((cfg) => (
                  <button
                    key={cfg}
                    type="button"
                    onClick={() => setConfigFilter(cfg)}
                    className={`btn-press border px-4 py-2 text-xs sm:text-sm cursor-pointer ${
                      configFilter === cfg
                        ? 'border-[#F5F1E8] bg-[#F5F1E8] font-medium text-[#141311]'
                        : 'border-[#B08D57]/35 text-[#F6EEE1] hover:border-[#B08D57]'
                    }`}
                  >
                    {cfg}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F1E8] text-[#141311] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {filteredProjects.length === 0 ? (
            <div className="border border-[#D9D1C2] bg-[#EBE4D5]/50 p-10 text-center">
              <p className="font-display text-2xl text-[#141311]">
                No developments match that exact filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLocationFilter('All');
                  setConfigFilter('All');
                }}
                className="btn-press mt-5 bg-[#141311] px-5 py-2.5 text-sm text-[#F5F1E8] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-8 border-b border-[#D9D1C2] pb-16 last:border-b-0 lg:grid-cols-12 lg:items-center lg:gap-12"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`plate-card lg:col-span-6 block ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <ArchitecturalPlate
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClass="aspect-[16/10]"
                      objectPositionClass="object-[50%_25%]"
                    />
                  </Link>

                  <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h2 className="font-display text-3xl sm:text-4xl text-[#141311]">
                      {project.name}
                    </h2>
                    <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#4B4740]">
                      {project.overview}
                    </p>

                    <div className="mt-6 border-y border-[#D9D1C2] divide-y divide-[#D9D1C2] text-sm">
                      <div className="flex items-center justify-between py-3">
                        <span className="text-xs tracking-[0.12em] text-[#59544D] uppercase">
                          Location
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#141311]">
                          <MapPin className="h-3.5 w-3.5 text-[#735830]" />
                          {project.location}, {project.city}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <span className="text-xs tracking-[0.12em] text-[#59544D] uppercase">
                          Configurations
                        </span>
                        <span className="font-medium text-[#141311] tabular-nums">
                          {project.configurations.join(' · ')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-6">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="btn-press group inline-flex items-center gap-2 bg-[#141311] px-6 py-3 text-sm font-medium text-[#F5F1E8] hover:bg-[#B08D57] hover:text-[#141311]"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="arrow-shift h-4 w-4" />
                      </Link>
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
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <EnquirySection />
    </div>
  );
}
