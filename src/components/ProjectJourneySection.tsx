import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../data/siteData';
import { AppLink } from '../lib/router';

function StepIllustration({ step }: { step: string }) {
  switch (step) {
    case '01':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20 shrink-0" fill="none" aria-hidden="true">
          <rect x="6" y="10" width="76" height="52" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <line x1="18" y1="26" x2="68" y2="26" stroke="#F7C800" strokeWidth="2" />
          <line x1="18" y1="38" x2="54" y2="38" stroke="#DCED31" strokeWidth="1.5" />
          <line x1="18" y1="48" x2="62" y2="48" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <circle cx="94" cy="48" r="18" stroke="#4C1D95" strokeWidth="2" fill="rgba(76,29,149,0.25)" />
          <path d="M88 48L93 53L102 42" stroke="#DCED31" strokeWidth="2" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 68H108" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <rect x="24" y="42" width="28" height="26" stroke="#F7C800" strokeWidth="1.5" fill="rgba(247,200,0,0.08)" />
          <path d="M52 55H94" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="94" y1="20" x2="94" y2="68" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="94" cy="20" r="5" fill="#F7C800" />
          <path d="M24 22H76" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          <line x1="24" y1="18" x2="24" y2="26" stroke="#DCED31" strokeWidth="1.5" />
          <line x1="76" y1="18" x2="76" y2="26" stroke="#DCED31" strokeWidth="1.5" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20 shrink-0" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="96" height="56" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
          <line x1="12" y1="30" x2="108" y2="30" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <rect x="20" y="38" width="28" height="8" fill="#4C1D95" />
          <rect x="44" y="50" width="40" height="8" fill="#F7C800" />
          <circle cx="88" cy="22" r="3" fill="#DCED31" />
          <circle cx="98" cy="22" r="3" fill="#F7C800" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20 shrink-0" fill="none" aria-hidden="true">
          <line x1="12" y1="70" x2="108" y2="70" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <path d="M24 70L62 16" stroke="#F7C800" strokeWidth="4" />
          <line x1="62" y1="16" x2="62" y2="44" stroke="#DCED31" strokeWidth="1.5" />
          <rect x="48" y="44" width="28" height="14" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
          <rect x="16" y="60" width="22" height="10" fill="#242631" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        </svg>
      );
  }
}

export function ProjectJourneySection({ standalone = false }: { standalone?: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="project-journey"
      aria-labelledby="journey-heading"
      className="relative bg-[#030712] text-white blueprint-grid-dark border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31]">
              <span>{standalone ? 'Work Process' : '08'}</span>
              <span aria-hidden="true">/</span>
              <span>From Site to Successful Lift</span>
            </div>

            <h2
              id="journey-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.06]"
            >
              A Structured Path From First Call to Final Set-Down.
            </h2>

            <p className="text-white/75 text-base leading-relaxed">
              Clear preparation removes site friction. Select each stage along the vertical engineering rail to review
              how project requirements progress from enquiry to crane support.
            </p>

            {/* Quick Stage Selector Indicators */}
            <div className="pt-2 space-y-1.5">
              {WORK_PROCESS_STEPS.map((item, idx) => {
                const active = activeIndex === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-left border transition-colors ${
                      active
                        ? 'bg-[#4C1D95] border-[#DCED31] text-white'
                        : 'bg-[#0A0E1B] border-white/10 text-white/65 hover:text-white'
                    }`}
                  >
                    <span className="text-sm font-medium">
                      Step {item.step} — {item.title}
                    </span>
                    <span
                      className={`w-2 h-2 ${active ? 'bg-[#F7C800]' : 'bg-white/20'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-4">
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <span>Start Your Project Discussion</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>

            <p className="font-mono text-[11px] text-white/50 leading-relaxed pt-2 border-t border-white/10">
              Clarification: Actual project requirements, assessment depth, and coordination steps may vary depending
              on site complexity, load geometry, and operational conditions.
            </p>
          </div>

          {/* Right Vertical Engineering Rail + 4 Interactive Stages (8 cols) */}
          <div className="lg:col-span-8 relative pl-8 sm:pl-14">
            {/* Vertical Measurement Rail */}
            <div
              className="absolute left-2.5 sm:left-5 top-0 bottom-0 w-[2px] bg-white/15"
              aria-hidden="true"
            >
              {/* Moving Signal Yellow Indicator synced to active step */}
              <div
                className="w-[6px] -ml-[2px] bg-[#F7C800] transition-transform duration-300"
                style={{
                  height: '25%',
                  transform: `translateY(${activeIndex * 100}%)`,
                }}
              />
            </div>

            <div className="space-y-6">
              {WORK_PROCESS_STEPS.map((item, idx) => {
                const active = activeIndex === idx;
                return (
                  <article
                    key={item.step}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative p-6 sm:p-8 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#101528] border-[#F7C800]'
                        : 'bg-[#080C18] border-white/15 hover:border-white/35'
                    }`}
                  >
                    {/* Rail Connection Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] sm:-left-[42px] top-9 w-4 h-4 border-2 transition-colors ${
                        active
                          ? 'bg-[#F7C800] border-[#030712]'
                          : 'bg-[#030712] border-white/40'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
                          <span className="text-[#F7C800] font-semibold tabular-nums">
                            Step {item.step}
                          </span>
                          <span aria-hidden="true" className="text-white/30">
                            /
                          </span>
                          <span className="text-[#DCED31]">{item.subtitle}</span>
                        </div>

                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                          {item.title}
                        </h3>

                        <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl">
                          {item.description}
                        </p>

                        <ul className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-white/10">
                          {item.checklist.map((point) => (
                            <li key={point} className="text-xs text-white/75 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-[#DCED31] mt-1.5 shrink-0" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="sm:pt-2">
                        <StepIllustration step={item.step} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
