import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from '../components/IndustrialImage';
import { ClosingCampaign } from '../components/ClosingCampaign';

interface ServiceDetailPageProps {
  slug: string;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number>(0);

  if (!service) {
    return (
      <div className="bg-[#030712] text-white py-28 px-6 text-center space-y-6">
        <div className="font-mono text-xs uppercase tracking-widest text-[#F7C800]">Service Not Found</div>
        <h1 className="font-display font-extrabold text-4xl">Lifting Service Not Located</h1>
        <AppLink
          to="/services"
          className="inline-flex items-center gap-2 bg-[#F7C800] text-[#030712] font-display font-bold text-sm px-6 py-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Services</span>
        </AppLink>
      </div>
    );
  }

  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <div>
      {/* DISTINCTIVE HERO & PRIMARY STORYTELLING PER SERVICE (8 unique visual compositions) */}
      <ServiceDistinctiveHero service={service} />

      {/* SERVICE-SPECIFIC APPLICATIONS & PROJECT CONSIDERATIONS */}
      <ServiceBodyComposition service={service} />

      {/* SERVICE-SPECIFIC FAQS + RELATED SERVICES */}
      <section className="bg-[#030712] text-white border-t border-white/10 py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Service FAQs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
              Service Questions
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
              Key Questions for {service.shortLabel}
            </h2>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {service.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-start justify-between gap-4 text-left"
                    >
                      <span className="font-display font-bold text-lg text-white">{faq.q}</span>
                      <span className="w-8 h-8 shrink-0 border border-white/25 flex items-center justify-center text-[#F7C800]">
                        {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {open && <p className="pb-5 text-sm sm:text-base text-white/75 leading-relaxed">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Lifting Services */}
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7C800]">
              Related Lifting Capabilities
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
              Coordinated Services
            </h2>

            <div className="space-y-4">
              {relatedServices.map((rel) => (
                <AppLink
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group block p-5 bg-[#0C1120] border border-white/15 hover:border-[#F7C800] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-xs text-[#DCED31] tabular-nums mb-1">
                        Operation {rel.number}
                      </div>
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-[#F7C800] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-white/70 mt-1.5">{rel.summary}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#F7C800] shrink-0 mt-1" />
                  </div>
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}

function ServiceDistinctiveHero({ service }: { service: ServiceItem }) {
  // 8 genuinely different hero compositions keyed by service.layoutVariant
  switch (service.layoutVariant) {
    case 'split-blueprint':
      return (
        <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <AppLink to="/services" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/65 hover:text-[#DCED31]">
                <ArrowLeft className="w-3.5 h-3.5" /> All Crane Rental Services
              </AppLink>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
                <span>Service {service.number}</span>
                <span>/</span>
                <span>{service.technicalAxisLabel}</span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                {service.title}
              </h1>
              <p className="text-lg text-white/80 leading-relaxed">{service.extendedOverview}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
                >
                  <span>Request Quote for This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
            <div className="lg:col-span-6 border-2 border-[#F7C800] overflow-hidden aspect-[4/3]">
              <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            </div>
          </div>
        </section>
      );

    case 'monolith-dossier':
      return (
        <section className="bg-[#030712] text-white border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-20 space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <AppLink to="/services" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/70 hover:text-[#DCED31]">
                <ArrowLeft className="w-3.5 h-3.5" /> Crane Rental Services
              </AppLink>
              <span className="font-mono text-xs text-[#F7C800] uppercase tracking-widest">
                Operation {service.number} — {service.technicalAxisLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <h1 className="lg:col-span-8 font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[0.98]">
                {service.title}
              </h1>
              <div className="lg:col-span-4 space-y-4">
                <p className="text-white/80 text-base">{service.heroStatement}</p>
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
                >
                  <span>Plan Machinery Movement</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 aspect-[16/9] border border-[#4C1D95] overflow-hidden">
                <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
              </div>
              <div className="lg:col-span-4 bg-[#4C1D95] p-8 flex flex-col justify-between">
                <div className="font-mono text-xs uppercase tracking-widest text-[#DCED31]">Operational Brief</div>
                <p className="text-white/95 text-base leading-relaxed my-6">{service.extendedOverview}</p>
                <div className="font-mono text-xs text-[#F7C800]">Factory &amp; Plant Lifting Focus</div>
              </div>
            </div>
          </div>
        </section>
      );

    case 'asymmetric-editorial':
      return (
        <section className="bg-[#E9E1D8] text-[#030712] border-b border-[#030712]/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1 border-2 border-[#030712] overflow-hidden aspect-[4/3] lg:aspect-auto">
              <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">
                  <span>Operation {service.number}</span>
                  <span>{service.technicalAxisLabel}</span>
                </div>
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                  {service.title}
                </h1>
                <p className="text-lg text-[#030712]/80 leading-relaxed">{service.extendedOverview}</p>
              </div>
              <div className="pt-4 border-t border-[#030712]/20 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#030712] hover:bg-[#4C1D95] text-[#F7C800] font-display font-bold text-sm px-6 py-3.5 transition-colors"
                >
                  <span>Schedule Loading / Unloading Support</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
                <AppLink to="/services" className="font-mono text-xs uppercase tracking-wider text-[#030712] underline">
                  All Services
                </AppLink>
              </div>
            </div>
          </div>
        </section>
      );

    case 'structural-grid':
      return (
        <section className="bg-[#030712] text-white blueprint-grid-purple border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/20">
              <div className="lg:col-span-7 p-8 sm:p-12 bg-[#030712]/90 space-y-6">
                <div className="inline-block bg-[#F7C800] text-[#030712] font-mono text-xs font-bold px-3 py-1">
                  STRUCTURAL LIFTING {service.number}
                </div>
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.02]">
                  {service.title}
                </h1>
                <p className="text-white/80 text-base sm:text-lg leading-relaxed">{service.extendedOverview}</p>
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
                >
                  <span>Discuss Structural Erection Lift</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
              <div className="lg:col-span-5 relative min-h-[340px] border-t lg:border-t-0 lg:border-l border-white/20">
                <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
              </div>
            </div>
          </div>
        </section>
      );

    case 'industrial-brown-split':
      return (
        <section className="bg-[#6B504C] text-white border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 aspect-[3/4] border-2 border-[#030712] overflow-hidden">
              <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7C800]">
                Operation {service.number} / {service.technicalAxisLabel}
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
                {service.title}
              </h1>
              <p className="text-white/90 text-lg leading-relaxed max-w-2xl">{service.extendedOverview}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
                >
                  <span>Coordinate Equipment Relocation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </section>
      );

    case 'infrastructure-panoramic':
      return (
        <section className="relative bg-[#030712] text-white border-b border-white/10">
          <div className="relative h-[46vh] min-h-[340px] w-full overflow-hidden">
            <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
          </div>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 -mt-20 relative z-10 pb-20">
            <div className="bg-[#030712] border border-[#F7C800] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
                  Civil Infrastructure {service.number} / {service.technicalAxisLabel}
                </div>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
                  {service.title}
                </h1>
                <p className="text-white/80 text-base sm:text-lg leading-relaxed">{service.extendedOverview}</p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <AppLink
                  to="/quote"
                  service={service.shortLabel}
                  className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-4"
                >
                  <span>Discuss Infrastructure Lift</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </section>
      );

    case 'warehouse-matrix':
      return (
        <section className="bg-[#4C1D95] text-white border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
                Operation {service.number} / {service.technicalAxisLabel}
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                {service.title}
              </h1>
              <p className="text-white/90 text-lg leading-relaxed">{service.extendedOverview}</p>
              <AppLink
                to="/quote"
                service={service.shortLabel}
                className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
              >
                <span>Arrange Facility Handling Support</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
            </div>
            <div className="lg:col-span-5 border-2 border-[#DCED31] aspect-[4/3] overflow-hidden">
              <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            </div>
          </div>
        </section>
      );

    default: // precision-alignment
      return (
        <section className="bg-[#F3F4F6] text-[#030712] blueprint-grid-light border-b border-[#030712]/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-2 font-display font-extrabold text-6xl text-[#4C1D95] tabular-nums leading-none">
                {service.number}
              </div>
              <div className="lg:col-span-10 space-y-5">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#030712]/65">
                  {service.technicalAxisLabel}
                </div>
                <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
                  {service.title}
                </h1>
                <p className="text-lg text-[#030712]/80 max-w-3xl leading-relaxed">{service.extendedOverview}</p>
                <div className="pt-2">
                  <AppLink
                    to="/quote"
                    service={service.shortLabel}
                    className="inline-flex items-center gap-2 bg-[#030712] hover:bg-[#4C1D95] text-[#F7C800] font-display font-bold text-sm px-7 py-4 transition-colors"
                  >
                    <span>Plan Machinery Installation Lift</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </AppLink>
                </div>
              </div>
            </div>
            <div className="aspect-[21/9] border-2 border-[#030712] overflow-hidden">
              <IndustrialImage src={service.image} alt={service.imageAlt} wrapperClassName="w-full h-full" priority />
            </div>
          </div>
        </section>
      );
  }
}

function ServiceBodyComposition({ service }: { service: ServiceItem }) {
  const isOdd = Number(service.number) % 2 === 1;

  return (
    <section className={isOdd ? 'bg-[#FFFFFF] text-[#030712] py-20 lg:py-24' : 'bg-[#0B0F1E] text-white py-20 lg:py-24'}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Applications Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className={`font-mono text-xs uppercase tracking-[0.16em] font-semibold ${isOdd ? 'text-[#4C1D95]' : 'text-[#DCED31]'}`}>
            Typical Application Examples
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
            Where This Operation Supports Your Project
          </h2>
          <ul className="space-y-4 pt-2">
            {service.applications.map((app) => (
              <li
                key={app}
                className={`flex items-start gap-3.5 pb-4 border-b ${
                  isOdd ? 'border-[#030712]/15 text-[#030712]/85' : 'border-white/10 text-white/85'
                }`}
              >
                <span className="w-6 h-6 bg-[#F7C800] text-[#030712] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="text-base leading-relaxed">{app}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Project Considerations Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className={`font-mono text-xs uppercase tracking-[0.16em] font-semibold ${isOdd ? 'text-[#4C1D95]' : 'text-[#F7C800]'}`}>
            Engineering &amp; Site Considerations
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
            What We Assess Before Mobilization
          </h2>
          <div className="space-y-4">
            {service.considerations.map((item, idx) => (
              <div
                key={item.title}
                className={`p-6 border ${
                  isOdd
                    ? 'bg-[#F3F4F6] border-[#030712]/15 text-[#030712]'
                    : 'bg-[#12162A] border-[#4C1D95]/70 text-white'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-[#4C1D95] bg-[#F7C800] px-2 py-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-xl">{item.title}</h3>
                </div>
                <p className={`text-sm sm:text-base leading-relaxed ${isOdd ? 'text-[#030712]/75' : 'text-white/75'}`}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <AppLink
              to="/quote"
              service={service.shortLabel}
              className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-extrabold text-sm px-7 py-4 transition-colors"
            >
              <span>Submit Your {service.shortLabel} Requirement</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
