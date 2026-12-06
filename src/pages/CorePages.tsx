import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IMAGES, SERVICES, VALUE_PROPOSITIONS } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from '../components/IndustrialImage';
import { EquipmentShowcase } from '../components/EquipmentShowcase';
import { ProjectJourneySection } from '../components/ProjectJourneySection';
import { InteractiveEngineeringLab } from '../components/InteractiveEngineeringLab';
import { ClosingCampaign } from '../components/ClosingCampaign';

export function CompanyPage() {
  return (
    <div>
      {/* About Us Editorial Hero */}
      <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
              About Kronverk Heavy Lifting
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
              PRACTICAL LIFTING SUPPORT FOR REAL INDUSTRIAL WORK.
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-2xl">
              Kronverk Heavy Lifting partners with construction contractors, civil infrastructure developers, factory
              engineers, warehouse operators, and EPC teams to plan and execute dependable crane rental support.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
              >
                <span>Start a Project Discussion</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                to="/services"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-sm font-medium px-6 py-3.5"
              >
                <span>Explore Lifting Services</span>
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-5 border-2 border-[#F7C800] aspect-[4/3] overflow-hidden">
            <IndustrialImage
              src={IMAGES.equipmentFleetYard}
              alt="Mobile cranes staged cleanly in an industrial yard at twilight"
              wrapperClassName="w-full h-full"
              priority
            />
          </div>
        </div>
      </section>

      {/* Operational Principles on Industrial Brown */}
      <section className="bg-[#6B504C] text-white py-20 lg:py-24 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7C800]">
              Operating Standards
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              How We Approach Every Lifting Requirement.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUE_PROPOSITIONS.map((item) => (
              <div key={item.number} className="bg-[#030712]/80 border border-white/15 p-7 space-y-3">
                <div className="font-display font-extrabold text-3xl text-[#F7C800] tabular-nums">{item.number}</div>
                <h3 className="font-display font-bold text-xl text-white">{item.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectJourneySection />
      <ClosingCampaign />
    </div>
  );
}

export function ServicesOverviewPage() {
  return (
    <div>
      <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
              Crane Rental &amp; Heavy Lifting Capabilities
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
              EIGHT SPECIALIST LIFTING OPERATIONS.
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Select any lifting service below to review dedicated operational details, application examples,
              pre-mobilization considerations, and direct quote configuration.
            </p>
          </div>
        </div>
      </section>

      {/* Varied Editorial List of All 8 Services (Not Uniform Cards) */}
      <section className="bg-[#F3F4F6] text-[#030712] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#030712]/20 bg-white overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[260px] ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    wrapperClassName="w-full h-full"
                    fallbackLabel={service.title}
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#4C1D95] font-semibold">
                      <span className="tabular-nums">Operation {service.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{service.technicalAxisLabel}</span>
                    </div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#030712]">
                      {service.title}
                    </h2>
                    <p className="text-[#030712]/75 text-base leading-relaxed">{service.extendedOverview}</p>
                  </div>

                  <div className="pt-4 border-t border-[#030712]/10 flex flex-wrap items-center gap-4">
                    <AppLink
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 bg-[#030712] hover:bg-[#4C1D95] text-[#F7C800] font-display font-bold text-sm px-5 py-3 transition-colors"
                    >
                      <span>Open Service Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                    <AppLink
                      to="/quote"
                      service={service.shortLabel}
                      className="inline-flex items-center gap-2 border border-[#030712]/30 hover:bg-[#F7C800] hover:border-[#F7C800] text-[#030712] font-display font-bold text-sm px-5 py-3 transition-colors"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </AppLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}

export function EquipmentPage() {
  return (
    <div>
      <EquipmentShowcase standalone />
      <InteractiveEngineeringLab />
      <ClosingCampaign />
    </div>
  );
}

export function ProcessPage() {
  return (
    <div>
      <ProjectJourneySection standalone />
      <InteractiveEngineeringLab />
      <ClosingCampaign />
    </div>
  );
}
