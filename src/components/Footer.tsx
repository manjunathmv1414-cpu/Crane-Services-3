import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { AppLink } from '../lib/router';
import { COMPANY_INFO, INDUSTRIES, SERVICES } from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#030712] text-white border-t border-white/15 overflow-hidden">
      {/* Subtle blueprint architectural grid lines */}
      <div className="absolute inset-0 blueprint-grid-dark pointer-events-none opacity-80" aria-hidden="true" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        {/* Top Brand + Technical Lime Graphic Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <AppLink to="/" className="inline-flex items-center gap-3 group">
              <svg width="32" height="32" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" fill="#F7C800" />
                <path d="M5 23L15 5H21L11 23H5Z" fill="#030712" />
                <path d="M18 11H23V23H18V11Z" fill="#4C1D95" />
                <rect x="18" y="5" width="5" height="3.5" fill="#DCED31" />
              </svg>
              <span className="font-display font-extrabold text-2xl tracking-[0.06em] text-white group-hover:text-[#F7C800] transition-colors">
                {COMPANY_INFO.wordmark}
              </span>
            </AppLink>

            <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-md">
              {COMPANY_INFO.tagline}
            </p>

            {/* Small lime-coloured technical crane vector graphic */}
            <div className="pt-2">
              <svg
                width="260"
                height="44"
                viewBox="0 0 260 44"
                fill="none"
                className="max-w-full"
                aria-hidden="true"
              >
                <line x1="0" y1="36" x2="260" y2="36" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                <path d="M16 36L54 8H220" stroke="#DCED31" strokeWidth="1.5" />
                <path d="M36 36V20L54 8" stroke="#DCED31" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="184" y1="8" x2="184" y2="28" stroke="#F7C800" strokeWidth="1.5" />
                <path d="M180 28C180 31 184 33 187 30.5" stroke="#F7C800" strokeWidth="1.5" />
                <rect x="12" y="31" width="34" height="5" fill="#4C1D95" />
                <circle cx="54" cy="8" r="2.5" fill="#DCED31" />
                <circle cx="184" cy="8" r="2.5" fill="#F7C800" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Quick Navigation */}
            <div>
              <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-[#F7C800] mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <AppLink to="/" className="hover:text-[#DCED31] transition-colors">
                    Home
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/company" className="hover:text-[#DCED31] transition-colors">
                    About Us
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/equipment" className="hover:text-[#DCED31] transition-colors">
                    Equipment
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/process" className="hover:text-[#DCED31] transition-colors">
                    Work Process
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/projects" className="hover:text-[#DCED31] transition-colors">
                    Projects
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/resources" className="hover:text-[#DCED31] transition-colors">
                    Resources &amp; Insights
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/faq" className="hover:text-[#DCED31] transition-colors">
                    FAQs
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/quote" className="hover:text-[#F7C800] font-semibold text-white transition-colors">
                    Request a Quote
                  </AppLink>
                </li>
              </ul>
            </div>

            {/* Crane Rental Services */}
            <div>
              <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-[#F7C800] mb-4">
                Crane Rental Services
              </h2>
              <ul className="space-y-2.5 text-sm text-white/75">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <AppLink
                      to={`/services/${service.slug}`}
                      className="hover:text-[#DCED31] transition-colors leading-snug block"
                    >
                      {service.shortLabel}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries + Contact */}
            <div className="space-y-7">
              <div>
                <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-[#F7C800] mb-4">
                  Industries
                </h2>
                <ul className="space-y-2 text-sm text-white/75">
                  {INDUSTRIES.map((industry) => (
                    <li key={industry.slug}>
                      <AppLink
                        to={`/industries/${industry.slug}`}
                        className="hover:text-[#DCED31] transition-colors leading-snug block"
                      >
                        {industry.title}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Operations Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-white/10 text-sm">
          <div className="md:col-span-4 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#DCED31] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/50 mb-1">
                Operations Office
              </div>
              <p className="text-white/80">{COMPANY_INFO.address}</p>
            </div>
          </div>

          <div className="md:col-span-4 flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#F7C800] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/50 mb-1">
                Direct Enquiry Desk
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-white hover:text-[#F7C800] font-mono tabular-nums transition-colors block"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-white/75 hover:text-[#DCED31] transition-colors inline-flex items-center gap-1.5 mt-1"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-end justify-between gap-3">
            <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-wider text-white/70">
              <AppLink to="/contact" className="hover:text-[#F7C800] transition-colors inline-flex items-center gap-1">
                LinkedIn <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </AppLink>
              <AppLink to="/contact" className="hover:text-[#F7C800] transition-colors inline-flex items-center gap-1">
                YouTube <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </AppLink>
              <AppLink to="/contact" className="hover:text-[#F7C800] transition-colors inline-flex items-center gap-1">
                Contact Desk <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </AppLink>
            </div>
            <AppLink
              to="/quote"
              className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#030712] bg-[#F7C800] hover:bg-[#DCED31] px-4 py-2 transition-colors self-start md:self-end"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <AppLink to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </AppLink>
            <AppLink to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </AppLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
