import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from './IndustrialImage';

export function ClosingCampaign() {
  return (
    <section
      aria-labelledby="closing-campaign-heading"
      className="relative bg-[#030712] text-white overflow-hidden border-t border-white/10"
    >
      {/* Full-width industrial crane silhouette photograph */}
      <div className="absolute inset-0">
        <IndustrialImage
          src={IMAGES.closingSilhouette}
          alt="Monumental crane boom silhouetted against a dusk industrial skyline"
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover opacity-55"
          fallbackLabel="Industrial Crane Skyline"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/80 to-[#030712]/35" />
      </div>

      {/* Bold Signal Yellow Architectural Geometric Overlay */}
      <div
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-[34%] bg-[#F7C800] pointer-events-none"
        style={{ clipPath: 'polygon(26% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />
      {/* Diagonal Structural Crane Truss Accent */}
      <svg
        className="hidden lg:block absolute right-[12%] top-0 h-full w-64 pointer-events-none"
        viewBox="0 0 220 500"
        fill="none"
        aria-hidden="true"
      >
        <line x1="170" y1="0" x2="25" y2="500" stroke="#030712" strokeWidth="3" />
        <line x1="205" y1="0" x2="60" y2="500" stroke="#4C1D95" strokeWidth="2" />
        <line x1="150" y1="80" x2="180" y2="95" stroke="#030712" strokeWidth="1.5" />
        <line x1="125" y1="160" x2="155" y2="175" stroke="#030712" strokeWidth="1.5" />
        <line x1="100" y1="240" x2="130" y2="255" stroke="#030712" strokeWidth="1.5" />
        <line x1="75" y1="320" x2="105" y2="335" stroke="#030712" strokeWidth="1.5" />
      </svg>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-24 lg:py-32">
        <div className="max-w-3xl space-y-7">
          <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase text-[#DCED31]">
            <span>13</span>
            <span aria-hidden="true">/</span>
            <span>Make the Next Move</span>
          </div>

          <h2
            id="closing-campaign-heading"
            className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.98]"
          >
            <span className="block">BIG LOADS.</span>
            <span className="block text-[#F7C800]">IMPORTANT MOVES.</span>
            <span className="block">LET&apos;S GET STARTED.</span>
          </h2>

          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-xl">
            Tell us what your project needs to lift, move, or position. Let&apos;s discuss the right crane rental
            support for your requirements.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <AppLink
              to="/quote"
              className="inline-flex items-center gap-2.5 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-extrabold text-sm sm:text-base px-8 py-4 transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </AppLink>

            <AppLink
              to="/contact"
              className="inline-flex items-center gap-2.5 bg-[#030712]/80 hover:bg-[#4C1D95] border border-white/30 hover:border-[#DCED31] text-white font-display font-bold text-sm sm:text-base px-7 py-4 transition-colors"
            >
              <span>Contact Our Team</span>
            </AppLink>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-sm text-[#DCED31] hover:text-[#F7C800] transition-colors px-2 py-2 tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
