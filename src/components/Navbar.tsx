import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';
import { MagneticWrap } from './MagneticButton';
import { BRAND } from '../data/brand';
import { PROJECTS } from '../data/projects';
import { EASE_DRAWER_BEZIER, EASE_OUT_BEZIER } from '../animations/motion';

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleConnectClick = () => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById('enquiry');
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    navigate('/contact');
  };

  const solidHeader = !isHome || scrolled || mobileOpen;

  const navLinkClass = (active: boolean) =>
    `text-[15px] tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
      active
        ? 'text-[#B08D57]'
        : 'text-[#F6EEE1]/90 hover:text-[#B08D57]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        solidHeader
          ? 'bg-[#141311]/96 border-[#B08D57]/35 backdrop-blur-xs'
          : 'bg-[#141311]/85 border-[#B08D57]/30'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link
          to="/"
          className="flex items-center gap-3 text-[#F6EEE1] focus-visible:outline-[#B08D57]"
          aria-label="HUM Developers Home"
        >
          <BrandMonogram className="h-10 w-9 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-[0.08em] text-[#F6EEE1]">
              HUM
            </span>
            <span className="text-[10px] tracking-[0.26em] text-[#C8C1B4] uppercase mt-1">
              Developers
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          <Link
            to="/"
            data-active={pathname === '/'}
            className={`nav-link-rule ${navLinkClass(pathname === '/')}`}
          >
            Home
          </Link>
          <Link
            to="/about"
            data-active={pathname === '/about'}
            className={`nav-link-rule ${navLinkClass(pathname === '/about')}`}
          >
            About Us
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              data-active={
                pathname.startsWith('/developments') || pathname.startsWith('/projects')
              }
              className={`nav-link-rule inline-flex items-center gap-1.5 text-[15px] tracking-[0.01em] transition-colors duration-200 cursor-pointer ${
                pathname.startsWith('/developments') || pathname.startsWith('/projects')
                  ? 'text-[#B08D57]'
                  : 'text-[#F6EEE1]/90 hover:text-[#B08D57]'
              }`}
            >
              Our Developments
              <ChevronDown
                className={`h-4 w-4 ${
                  reduceMotion
                    ? ''
                    : 'transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'
                } ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  role="menu"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(-4px) scale(0.96)' }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, transform: 'translateY(0px) scale(1)' }
                  }
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(-4px) scale(0.96)' }
                  }
                  transition={{ duration: 0.18, ease: EASE_OUT_BEZIER }}
                  style={{ transformOrigin: 'top left' }}
                  className="absolute left-0 top-full mt-3 w-80 border border-[#B08D57]/40 bg-[#141311] p-2 shadow-2xl"
                >
                  <Link
                    to="/developments"
                    role="menuitem"
                    className="flex items-center justify-between border-b border-[#B08D57]/20 px-3 py-2.5 text-sm font-medium text-[#F6EEE1] transition-colors duration-150 hover:bg-[#1D1B18] hover:text-[#B08D57]"
                  >
                    <span>All Residential Developments</span>
                    <ArrowUpRight className="h-4 w-4 text-[#B08D57]" />
                  </Link>
                  <div className="mt-1 flex flex-col">
                    {PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        role="menuitem"
                        className="flex items-baseline justify-between px-3 py-2.5 text-sm transition-colors duration-150 hover:bg-[#1D1B18]"
                      >
                        <span className="text-[#F6EEE1]">{project.name}</span>
                        <span className="text-xs text-[#C8C1B4]">
                          {project.location}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/presence"
            data-active={pathname === '/presence'}
            className={`nav-link-rule ${navLinkClass(pathname === '/presence')}`}
          >
            Our Presence
          </Link>
          <Link
            to="/contact"
            data-active={pathname === '/contact'}
            className={`nav-link-rule ${navLinkClass(pathname === '/contact')}`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <MagneticWrap className="hidden sm:inline-block">
            <button
              type="button"
              onClick={handleConnectClick}
              className="btn-press inline-flex items-center justify-center border border-[#B08D57]/75 px-5 py-2.5 text-sm tracking-[0.02em] text-[#F6EEE1] hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#141311] cursor-pointer"
            >
              Let&apos;s Connect
            </button>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center border border-[#B08D57]/40 p-2 text-[#F6EEE1] hover:border-[#B08D57] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-8px)' }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }
            }
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-8px)' }
            }
            transition={{ duration: 0.28, ease: EASE_DRAWER_BEZIER }}
            className="lg:hidden border-t border-[#B08D57]/25 bg-[#141311] px-5 pb-8 pt-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              <Link
                to="/"
                className="border-b border-[#B08D57]/15 py-3 text-base text-[#F6EEE1]"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="border-b border-[#B08D57]/15 py-3 text-base text-[#F6EEE1]"
              >
                About Us
              </Link>
              <Link
                to="/developments"
                className="border-b border-[#B08D57]/15 py-3 text-base text-[#F6EEE1]"
              >
                Our Developments
              </Link>
              <div className="border-b border-[#B08D57]/15 py-2 pl-4 flex flex-col gap-1.5">
                {PROJECTS.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    className="flex items-center justify-between py-1.5 text-sm text-[#C8C1B4] hover:text-[#B08D57]"
                  >
                    <span>{project.name}</span>
                    <span className="text-xs text-[#A39D91]">{project.location}</span>
                  </Link>
                ))}
              </div>
              <Link
                to="/presence"
                className="border-b border-[#B08D57]/15 py-3 text-base text-[#F6EEE1]"
              >
                Our Presence
              </Link>
              <Link
                to="/contact"
                className="border-b border-[#B08D57]/15 py-3 text-base text-[#F6EEE1]"
              >
                Contact
              </Link>
            </nav>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleConnectClick}
                className="btn-press w-full bg-[#F5F1E8] py-3 text-sm font-medium text-[#141311] cursor-pointer"
              >
                Let&apos;s Connect
              </button>
              <a
                href={BRAND.phoneHref}
                className="btn-press inline-flex items-center justify-center gap-2 border border-[#B08D57]/50 py-3 text-sm text-[#F6EEE1]"
              >
                <Phone className="h-4 w-4 text-[#B08D57]" />
                {BRAND.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
