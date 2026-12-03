import { PHILOSOPHY_PILLARS } from '../data/brand';

export function PhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-[#141311] text-[#F6EEE1] border-b border-[#B08D57]/30"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Half: Architectural Interior/Courtyard Photograph */}
        <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[760px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#B08D57]/30">
          <div data-parallax-wrap className="relative -top-[5%] h-[110%] w-full overflow-hidden">
            <img
              src="/images/philosophy-courtyard.png"
              alt="Double-height travertine residential lobby opening onto a landscaped bronze courtyard"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141311]/92 via-[#141311]/45 to-transparent p-6 sm:p-8">
            <p className="text-xs tracking-[0.16em] text-[#B08D57] uppercase">
              Material Honesty &amp; Proportion
            </p>
            <p className="mt-1 text-sm text-[#F6EEE1]/95">
              Natural stone thresholds, daylight-led floor plates, and enduring joinery.
            </p>
          </div>
        </div>

        {/* Right Half: Split Editorial Ledger */}
        <div className="lg:col-span-7 px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <h2
            id="philosophy-heading"
            className="font-display text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] text-[#F6EEE1]"
          >
            Every Development Begins With a Promise.
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#C8C1B4]">
            What separates an enduring residential developer from a single-project venture is the
            discipline applied before the first foundation is poured — and the accountability kept
            long after possession.
          </p>

          <dl className="mt-12 divide-y divide-[#B08D57]/25 border-y border-[#B08D57]/25">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6 sm:py-6"
              >
                <dt className="sm:col-span-5 flex items-baseline gap-3 font-medium text-[#F6EEE1]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#B08D57] translate-y-[-2px]" aria-hidden="true" />
                  <span>{pillar.title}</span>
                </dt>
                <dd className="sm:col-span-7 text-sm leading-relaxed text-[#C8C1B4]">
                  {pillar.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
