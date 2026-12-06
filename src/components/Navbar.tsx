import { useEffect, useState } from 'react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { AppLink, useRouter } from '../lib/router';
import { COMPANY_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Company', to: '/company' },
  { label: 'Services', to: '/services' },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#030712]/95 backdrop-blur-md border-b border-white/10">
      {/* Slim technical strip — collapses smoothly on scroll so mobile & desktop sticky height stays compact */}
      <div
        className={`hidden md:block border-b border-white/10 bg-[#030712] transition-all duration-200 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-between text-[11px] font-mono tracking-[0.14em] text-white/70">
          <div className="flex items-center divide-x divide-white/15">
            <span className="pr-4 flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 bg-[#DCED31]" aria-hidden="true" />
              CRANE RENTAL SOLUTIONS
            </span>
            <span className="px-4">HEAVY LIFTING SUPPORT</span>
            <span className="pl-4">INDUSTRIAL MACHINERY MOVEMENT</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={COMPANY_INFO.phoneHref}
              className="text-white/80 hover:text-[#F7C800] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#DCED31]" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="text-white/65 hover:text-white transition-colors whitespace-nowrap"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 transition-all duration-200 ${
          scrolled ? 'h-14' : 'h-16 lg:h-[72px]'
        }`}
      >
        {/* Brand Wordmark */}
        <AppLink
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          aria-label="Kronverk Heavy Lifting Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <rect width="28" height="28" fill="#F7C800" />
            <path d="M5 23L15 5H21L11 23H5Z" fill="#030712" />
            <path d="M18 11H23V23H18V11Z" fill="#4C1D95" />
            <rect x="18" y="5" width="5" height="3.5" fill="#DCED31" />
          </svg>
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-[0.06em] text-white group-hover:text-[#F7C800] transition-colors">
            {COMPANY_INFO.wordmark}
          </span>
        </AppLink>

        {/* Horizontal Desktop Navigation — sharp typography, no rounded buttons */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#DCED31]' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                    active ? 'bg-[#DCED31] scale-x-100' : 'bg-[#F7C800] scale-x-0'
                  }`}
                />
              </AppLink>
            );
          })}
        </nav>

        {/* Right Actions: Compact Phone (on scrolled/md+) + Sharp Signal Yellow CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex xl:hidden lg:inline-flex items-center gap-1.5 text-xs font-mono text-white/80 hover:text-[#F7C800] transition-colors whitespace-nowrap shrink-0 pr-2 border-r border-white/15"
            aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#DCED31]" aria-hidden="true" />
            <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <AppLink
            to="/quote"
            className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-xs sm:text-sm tracking-wide px-4 sm:px-5 py-2.5 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Plan Your Lift</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white hover:border-[#F7C800] hover:text-[#F7C800] transition-colors shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/15 bg-[#030712] blueprint-grid-dark">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-1">
            <div className="pb-3 mb-2 border-b border-white/10 font-mono text-[11px] tracking-[0.12em] text-white/60 flex flex-wrap gap-x-4 gap-y-1">
              <span>CRANE RENTAL SOLUTIONS</span>
              <span aria-hidden="true">/</span>
              <span>HEAVY LIFTING SUPPORT</span>
            </div>

            {NAV_LINKS.map((item, idx) => {
              const active = isActive(item.to);
              return (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between py-3 px-3 border-b border-white/5 text-base font-display font-semibold transition-colors ${
                    active ? 'text-[#DCED31] bg-white/5' : 'text-white hover:text-[#F7C800]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/40 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && <span className="w-2 h-2 bg-[#DCED31]" aria-hidden="true" />}
                </AppLink>
              );
            })}

            <div className="pt-4 mt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 border border-white/25 text-white font-mono text-sm hover:border-[#DCED31] hover:text-[#DCED31] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DCED31]" aria-hidden="true" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
              <AppLink
                to="/quote"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#F7C800] text-[#030712] font-display font-bold text-sm hover:bg-[#DCED31] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
