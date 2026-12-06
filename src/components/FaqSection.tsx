import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { AppLink } from '../lib/router';

export function FaqSection({ standalone = false }: { standalone?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#E9E1D8] text-[#030712] border-t border-[#030712]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Headline */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#4C1D95] font-semibold">
              <span>{standalone ? 'Knowledge Base' : '12'}</span>
              <span aria-hidden="true">/</span>
              <span>Clear Answers Before the Lift</span>
            </div>

            <h2
              id="faq-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.03] text-[#030712]"
            >
              GOOD PROJECTS START WITH CLEAR INFORMATION.
            </h2>

            <p className="text-[#030712]/75 text-base leading-relaxed max-w-md">
              Straightforward answers covering our eight crane rental services, machinery relocation support, quote
              preparation details, and site coordination.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <AppLink
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#030712] hover:bg-[#4C1D95] text-white font-display font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <span>Talk to Our Team</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2 border border-[#030712] hover:bg-[#F7C800] text-[#030712] font-display font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <span>Plan Your Lift</span>
              </AppLink>
            </div>
          </div>

          {/* Right Interactive Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#030712]/20 border-y border-[#030712]/20">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="bg-transparent">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xs tabular-nums text-[#4C1D95] font-semibold mt-1.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display font-bold text-lg sm:text-xl text-[#030712] group-hover:text-[#4C1D95] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`w-9 h-9 shrink-0 flex items-center justify-center border transition-colors ${
                        isOpen
                          ? 'bg-[#030712] border-[#030712] text-[#F7C800]'
                          : 'border-[#030712]/30 text-[#030712] group-hover:border-[#030712]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-9 pr-4 sm:pr-12 text-[#030712]/80 text-sm sm:text-base leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
