import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';
import { BRAND } from '../data/brand';
import { PROJECTS } from '../data/projects';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B08D57]/35 bg-[#141311] text-[#F6EEE1]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMonogram className="h-10 w-9" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg tracking-[0.08em] text-[#F6EEE1]">
                  HUM
                </span>
                <span className="mt-1 text-[10px] tracking-[0.26em] text-[#C8C1B4] uppercase">
                  Developers
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C8C1B4]">
              {BRAND.footerSummary}
            </p>
            <p className="mt-4 text-xs tracking-[0.12em] text-[#B08D57] uppercase">
              20+ Years · 4 Developments · 500+ Families
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.16em] text-[#B08D57] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C8C1B4]">
              <li>
                <Link to="/" className="hover:text-[#F6EEE1] transition-colors duration-150">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F6EEE1] transition-colors duration-150">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/developments"
                  className="hover:text-[#F6EEE1] transition-colors duration-150"
                >
                  Our Developments
                </Link>
              </li>
              <li>
                <Link
                  to="/presence"
                  className="hover:text-[#F6EEE1] transition-colors duration-150"
                >
                  Our Presence
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#F6EEE1] transition-colors duration-150"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.16em] text-[#B08D57] uppercase">
              Developments
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C8C1B4]">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 hover:text-[#F6EEE1] transition-colors duration-150"
                  >
                    <span>{project.name}</span>
                    <span className="text-xs text-[#A39D91]">({project.location})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.16em] text-[#B08D57] uppercase">
              Sales &amp; Corporate Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#C8C1B4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" />
                <span>{BRAND.city}</span>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F6EEE1] transition-colors duration-150"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B08D57]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F6EEE1] transition-colors duration-150 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B08D57]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>

            {BRAND.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {BRAND.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-[#B08D57]/40 px-3 py-1.5 text-xs text-[#F6EEE1] hover:border-[#B08D57]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 text-[#B08D57]" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Legal & Disclaimer Band */}
        <div className="mt-14 border-t border-[#B08D57]/20 pt-8 text-xs leading-relaxed text-[#A39D91]">
          <p>
            Disclaimer: Architectural visualizations and renders displayed on this corporate portfolio
            website are artistic representations intended to convey design character. Official
            project specifications, MahaRERA registrations, floor plans, and statutory disclosures
            are furnished on each project&apos;s official microsite and at the HUM Developers sales
            office upon enquiry.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[#C8C1B4]/80">
            <p>&copy; {year} {BRAND.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-[#B08D57] transition-colors duration-150">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#B08D57] transition-colors duration-150">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
