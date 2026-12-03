import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, MapPin, Phone, MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';
import { EnquiryForm } from '../components/EnquiryForm';
import { setupScrollReveal } from '../animations/motion';
import { BRAND } from '../data/brand';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/validation';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return setupScrollReveal(pageRef.current);
  }, [slug]);

  if (!project) {
    return (
      <section className="bg-[#F5F1E8] pt-36 pb-28 text-[#141311]">
        <SeoHead
          title="Development Not Found | HUM Developers"
          description="Explore HUM Developers' residential portfolio across Kandivali West and Borivali West, Mumbai."
          canonicalPath="/developments"
        />
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h1 className="font-display text-4xl sm:text-5xl">Development Not Found</h1>
          <p className="mt-4 max-w-[50ch] text-[#524E47]">
            The requested residential project route could not be located. Browse our complete
            Mumbai portfolio below.
          </p>
          <Link
            to="/developments"
            className="btn-press mt-8 inline-flex items-center gap-2 bg-[#141311] px-6 py-3 text-sm text-[#F5F1E8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Developments</span>
          </Link>
        </div>
      </section>
    );
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div ref={pageRef}>
      <SeoHead
        title={`${project.name} — ${project.location} | HUM Developers`}
        description={`${project.name} by HUM Developers in ${project.location}, Mumbai. Available configurations: ${project.configurations.join(', ')}.`}
        canonicalPath={`/projects/${project.slug}`}
      />

      {/* Project Hero */}
      <section className="bg-[#141311] pt-32 pb-16 text-[#F6EEE1] border-b border-[#B08D57]/35">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Link
            to="/developments"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#B08D57] uppercase hover:text-[#F6EEE1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All HUM Developments</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-[-0.02em] text-[#F6EEE1]">
                {project.name}
              </h1>

              <p className="mt-5 max-w-[52ch] text-base sm:text-lg leading-relaxed text-[#C8C1B4]">
                {project.overview}
              </p>

              <div className="mt-8 border-y border-[#B08D57]/25 divide-y divide-[#B08D57]/25 text-sm">
                <div className="flex items-center justify-between py-3.5">
                  <span className="text-xs tracking-[0.12em] text-[#C8C1B4] uppercase">
                    Developer
                  </span>
                  <span className="font-medium text-[#F6EEE1]">{BRAND.name}</span>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <span className="text-xs tracking-[0.12em] text-[#C8C1B4] uppercase">
                    Location
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#F6EEE1]">
                    <MapPin className="h-3.5 w-3.5 text-[#B08D57]" />
                    {project.location}, {project.city}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <span className="text-xs tracking-[0.12em] text-[#C8C1B4] uppercase">
                    Configurations
                  </span>
                  <span className="font-medium text-[#F6EEE1] tabular-nums">
                    {project.configurations.join(' · ')}
                  </span>
                </div>
                {project.possessionStatus && (
                  <div className="flex items-center justify-between py-3.5">
                    <span className="text-xs tracking-[0.12em] text-[#C8C1B4] uppercase">
                      Status
                    </span>
                    <span className="font-medium text-[#F6EEE1]">{project.possessionStatus}</span>
                  </div>
                )}
                {project.reraNumber && (
                  <div className="flex items-center justify-between py-3.5">
                    <span className="text-xs tracking-[0.12em] text-[#C8C1B4] uppercase">
                      MahaRERA
                    </span>
                    <span className="font-mono text-xs text-[#F6EEE1]">{project.reraNumber}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#project-enquiry"
                  className="btn-press bg-[#F5F1E8] px-6 py-3 text-sm font-medium text-[#141311] hover:bg-[#B08D57]"
                >
                  Request Details / Site Visit
                </a>
                {project.officialMicrositeUrl && (
                  <a
                    href={project.officialMicrositeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-2 border border-[#B08D57] px-6 py-3 text-sm text-[#F6EEE1] hover:bg-[#B08D57] hover:text-[#141311]"
                  >
                    <span>Visit Official Microsite</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchitecturalPlate
                src={project.image}
                alt={project.imageAlt}
                aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                objectPositionClass="object-[50%_25%]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Structured Slots (Amenities, Connectivity, RERA & Disclosures) */}
      <section className="bg-[#F5F1E8] text-[#141311] border-b border-[#D9D1C2]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t-2 border-[#B08D57] pt-6">
              <h2 className="font-display text-2xl text-[#141311]">Amenities &amp; Spaces</h2>
              {project.amenities && project.amenities.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm text-[#524E47]">
                  {project.amenities.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-[#524E47]">
                  Verified amenity schedules, podium specifications, and layout brochures for{' '}
                  {project.name} are shared directly by our sales office and official project
                  documentation upon enquiry.
                </p>
              )}
            </div>

            <div className="border-t-2 border-[#B08D57] pt-6">
              <h2 className="font-display text-2xl text-[#141311]">Neighbourhood &amp; Access</h2>
              {project.connectivityNotes && project.connectivityNotes.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm text-[#524E47]">
                  {project.connectivityNotes.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-[#524E47]">
                  Positioned in {project.location}, Mumbai—an established residential precinct with
                  neighbourhood schools, healthcare, and Western Suburbs road and rail links.
                  Guided site visits are available on request.
                </p>
              )}
            </div>

            <div className="border-t-2 border-[#B08D57] pt-6">
              <h2 className="font-display text-2xl text-[#141311]">RERA &amp; Official Records</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#524E47]">
                {project.reraNumber
                  ? `Registered under MahaRERA (${project.reraNumber}). Official statutory filings are available via Maharashtra RERA and our sales office.`
                  : `Official MahaRERA registration particulars, sanctioned floor plans, and unit availability for ${project.name} are furnished upon request through our Mumbai sales office${
                      project.officialMicrositeUrl ? ' and official project microsite' : ''
                    }.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project-Specific Enquiry Section */}
      <section id="project-enquiry" className="bg-[#141311] text-[#F6EEE1] border-b border-[#B08D57]/30">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F6EEE1]">
                Enquire About {project.name}
              </h2>
              <p className="text-base leading-relaxed text-[#C8C1B4]">
                Request floor plan brochures, configuration availability ({project.configurations.join(', ')}),
                or schedule a private site walkthrough with the HUM Developers team.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(project.name, 'site-visit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2 bg-[#B08D57] px-5 py-3 text-sm font-medium text-[#141311]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp for {project.name}</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="btn-press inline-flex items-center gap-2 border border-[#B08D57]/50 px-5 py-3 text-sm text-[#F6EEE1]"
                >
                  <Phone className="h-4 w-4 text-[#B08D57]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#B08D57]/35 bg-[#191714] p-6 sm:p-10">
              <EnquiryForm defaultProjectSlug={project.slug} defaultIntent="site-visit" />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Developments in Portfolio */}
      <section className="bg-[#F5F1E8] text-[#141311] py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <h2 className="font-display text-2xl sm:text-3xl text-[#141311]">
            More From the HUM Developers Portfolio
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="plate-card group border border-[#D9D1C2] bg-[#EBE4D5]/45 p-5 hover:border-[#B08D57] transition-colors duration-200"
              >
                <h3 className="font-display text-2xl text-[#141311] group-hover:text-[#735830]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#59544D]">
                  {item.location} · {item.configurations.join(', ')}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
