import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { PROJECTS } from '../data/projects';
import { EASE_OUT_BEZIER } from '../animations/motion';

export function LocationsSection() {
  const [selectedZone, setSelectedZone] = useState<'kandivali-west' | 'borivali-west'>(
    'kandivali-west'
  );
  const reduceMotion = useReducedMotion();

  const activeLocation = LOCATIONS.find((l) => l.id === selectedZone) ?? LOCATIONS[0];
  const zoneProjects = PROJECTS.filter((p) => p.location === activeLocation.name);

  return (
    <section
      id="presence"
      aria-labelledby="locations-heading"
      className="bg-[#F5F1E8] text-[#141311] border-b border-[#D9D1C2]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Corridor Selection & Neighbourhood Projects */}
          <div className="lg:col-span-6">
            <h2
              id="locations-heading"
              className="font-display text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] text-[#141311]"
            >
              Rooted Across Mumbai&apos;s Western Suburbs.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#4B4740]">
              Our developments are concentrated in established residential precincts of Kandivali
              West and Borivali West—two corridors shaped around enduring family life.
            </p>

            {/* Zone Switcher */}
            <div
              role="tablist"
              aria-label="Mumbai Western Suburbs Locations"
              className="mt-8 grid grid-cols-2 border border-[#141311]/20"
            >
              {LOCATIONS.map((zone) => {
                const isSelected = zone.id === selectedZone;
                return (
                  <button
                    key={zone.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedZone(zone.id)}
                    className={`btn-press relative px-4 py-3.5 text-left text-sm cursor-pointer ${
                      isSelected
                        ? 'bg-[#141311] text-[#F6EEE1]'
                        : 'bg-[#F5F1E8] text-[#141311] hover:bg-[#EBE4D5]'
                    }`}
                  >
                    <span className="block font-medium">{zone.name}</span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        isSelected ? 'text-[#B08D57]' : 'text-[#59544D]'
                      }`}
                    >
                      {PROJECTS.filter((p) => p.location === zone.name).length} Developments
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Zone Summary & Projects (fast 180ms non-blocking enter) */}
            <div className="mt-8 border border-[#D9D1C2] bg-[#EBE4D5]/55 p-6 sm:p-8 overflow-hidden">
              <motion.div
                key={activeLocation.id}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: 'blur(2px)', transform: 'translateY(6px)' }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' }
                }
                transition={{ duration: 0.18, ease: EASE_OUT_BEZIER }}
              >
                <p className="text-xs tracking-[0.14em] text-[#735830] uppercase font-medium">
                  {activeLocation.coordinatesLabel}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#141311]">
                  {activeLocation.character}
                </p>

                <div className="mt-6 divide-y divide-[#D9D1C2] border-t border-[#D9D1C2]">
                  {zoneProjects.map((project) => (
                    <div
                      key={project.slug}
                      className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <h3 className="font-display text-xl text-[#141311]">{project.name}</h3>
                        <p className="mt-1 text-xs text-[#4B4740] tabular-nums">
                          Configurations: {project.configurations.join(', ')}
                        </p>
                      </div>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#141311] link-underline hover:text-[#735830]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="arrow-shift h-4 w-4 text-[#735830]" />
                      </Link>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Custom Architectural Corridor Map Survey */}
          <div className="lg:col-span-6">
            <div className="border border-[#141311]/20 bg-[#141311] p-6 sm:p-8 text-[#F6EEE1]">
              <div className="flex items-center justify-between border-b border-[#B08D57]/30 pb-4 text-xs tracking-[0.14em] text-[#C8C1B4] uppercase">
                <span>Western Suburbs Corridor Survey</span>
                <span className="text-[#B08D57]">Mumbai</span>
              </div>

              <svg
                viewBox="0 0 560 440"
                fill="none"
                role="img"
                aria-label="Schematic architectural survey of HUM Developers presence across Borivali West and Kandivali West"
                className="mt-6 w-full h-auto"
              >
                {[70, 150, 230, 310, 390].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="20"
                    y1={y}
                    x2="540"
                    y2={y}
                    stroke="#B08D57"
                    strokeOpacity="0.14"
                    strokeDasharray="3 4"
                  />
                ))}
                {[110, 220, 330, 440].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="20"
                    x2={x}
                    y2="420"
                    stroke="#B08D57"
                    strokeOpacity="0.14"
                    strokeDasharray="3 4"
                  />
                ))}

                <path
                  d="M72 34 C86 115, 64 195, 78 275 C90 345, 74 390, 96 420"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <text
                  x="30"
                  y="245"
                  fill="#A39D91"
                  fontSize="10"
                  letterSpacing="2"
                  transform="rotate(-90 30 245)"
                >
                  ARABIAN SEA COASTLINE
                </text>

                <path
                  d="M235 28 L252 415"
                  stroke="#F6EEE1"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                <path
                  d="M362 28 L374 415"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                />
                <text x="384" y="54" fill="#C8C1B4" fontSize="10" letterSpacing="1.5">
                  WESTERN EXPRESS CORRIDOR
                </text>

                <g onClick={() => setSelectedZone('borivali-west')} className="cursor-pointer">
                  <rect
                    x="130"
                    y="72"
                    width="196"
                    height="112"
                    fill={selectedZone === 'borivali-west' ? '#B08D57' : '#1D1B18'}
                    fillOpacity={selectedZone === 'borivali-west' ? '0.16' : '0.95'}
                    stroke="#B08D57"
                    strokeWidth={selectedZone === 'borivali-west' ? '1.8' : '1'}
                    style={{
                      transition:
                        'fill-opacity 200ms cubic-bezier(0.23, 1, 0.32, 1), stroke-width 200ms cubic-bezier(0.23, 1, 0.32, 1)',
                    }}
                  />
                  <circle cx="154" cy="96" r="5" fill="#B08D57" />
                  <text x="168" y="100" fill="#F6EEE1" fontSize="14" fontWeight="600">
                    Borivali West
                  </text>
                  <text x="150" y="128" fill="#C8C1B4" fontSize="11">
                    HUM Gagansagar (1, 2 &amp; 3 BHK)
                  </text>
                  <text x="150" y="148" fill="#C8C1B4" fontSize="11">
                    HUM Sapphire (2 &amp; 3 BHK)
                  </text>
                </g>

                <g onClick={() => setSelectedZone('kandivali-west')} className="cursor-pointer">
                  <rect
                    x="148"
                    y="236"
                    width="212"
                    height="112"
                    fill={selectedZone === 'kandivali-west' ? '#B08D57' : '#1D1B18'}
                    fillOpacity={selectedZone === 'kandivali-west' ? '0.16' : '0.95'}
                    stroke="#B08D57"
                    strokeWidth={selectedZone === 'kandivali-west' ? '1.8' : '1'}
                    style={{
                      transition:
                        'fill-opacity 200ms cubic-bezier(0.23, 1, 0.32, 1), stroke-width 200ms cubic-bezier(0.23, 1, 0.32, 1)',
                    }}
                  />
                  <circle cx="172" cy="260" r="5" fill="#B08D57" />
                  <text x="186" y="264" fill="#F6EEE1" fontSize="14" fontWeight="600">
                    Kandivali West
                  </text>
                  <text x="168" y="292" fill="#C8C1B4" fontSize="11">
                    HUM GS Heights (1, 2 &amp; 3 BHK)
                  </text>
                  <text x="168" y="312" fill="#C8C1B4" fontSize="11">
                    HUM Emerald Heights (1–3 BHK)
                  </text>
                </g>
              </svg>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#B08D57]/25 pt-4 text-xs text-[#C8C1B4]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#B08D57]" />
                  Select a precinct on the survey to inspect its developments
                </span>
                <Link
                  to="/presence"
                  className="text-[#B08D57] underline underline-offset-4 hover:text-[#F6EEE1]"
                >
                  Presence Overview
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
