import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { INDUSTRIES, PROJECT_CATEGORIES, PROJECT_SHOWCASE, SERVICES } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from '../components/IndustrialImage';
import { ClosingCampaign } from '../components/ClosingCampaign';

export function IndustriesOverviewPage() {
  return (
    <div>
      <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
              Industries Served
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
              POWERING MOVEMENT ACROSS SIX INDUSTRIAL SECTORS.
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Every industry presents distinct ground conditions, safety protocols, and scheduling constraints. Explore
              how our crane rental support aligns with each operational environment.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] text-[#030712] py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <AppLink
              key={ind.slug}
              to={`/industries/${ind.slug}`}
              className="group border-2 border-[#4C1D95] bg-[#030712] text-white flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <IndustrialImage
                  src={ind.image}
                  alt={ind.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={ind.title}
                />
                <span className="absolute top-4 left-4 bg-[#F7C800] text-[#030712] font-mono font-bold text-xs px-2.5 py-1 tabular-nums">
                  {ind.number}
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#DCED31]">
                    {ind.verticalLabel}
                  </div>
                  <h2 className="font-display font-bold text-2xl group-hover:text-[#F7C800] transition-colors">
                    {ind.title}
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">{ind.caption}</p>
                </div>
                <div className="pt-4 border-t border-white/10 inline-flex items-center gap-2 font-display font-bold text-sm text-[#F7C800]">
                  <span>View Industry Brief</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </AppLink>
          ))}
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}

export function IndustryDetailPage({ slug }: { slug: string }) {
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    return (
      <div className="bg-[#030712] text-white py-28 px-6 text-center space-y-5">
        <h1 className="font-display font-extrabold text-4xl">Industry Sector Not Found</h1>
        <AppLink to="/industries" className="inline-flex items-center gap-2 bg-[#F7C800] text-[#030712] font-bold px-5 py-3 text-sm">
          <ArrowLeft className="w-4 h-4" /> All Industries
        </AppLink>
      </div>
    );
  }

  const relatedServices = SERVICES.filter((s) => industry.relatedServiceSlugs.includes(s.slug));

  return (
    <div>
      <section className="bg-[#030712] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <AppLink to="/industries" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/65 hover:text-[#DCED31]">
              <ArrowLeft className="w-3.5 h-3.5" /> All Industries
            </AppLink>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7C800]">
              Sector {industry.number} / {industry.verticalLabel}
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
              {industry.title}
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">{industry.overview}</p>
            <AppLink
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
            >
              <span>Discuss Your {industry.verticalLabel.toLowerCase()} Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
          <div className="lg:col-span-6 border-2 border-[#4C1D95] aspect-[16/10] overflow-hidden">
            <IndustrialImage src={industry.image} alt={industry.imageAlt} wrapperClassName="w-full h-full" priority />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F4F6] text-[#030712] py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">
              Typical Site Challenges
            </div>
            <h2 className="font-display font-extrabold text-3xl">Operational Realities We Plan Around</h2>
            <ul className="space-y-4">
              {industry.challenges.map((c, idx) => (
                <li key={c} className="p-5 bg-white border border-[#030712]/15 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#030712] bg-[#F7C800] px-2 py-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-base text-[#030712]/85">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">
              Lifting Operations Supported
            </div>
            <h2 className="font-display font-extrabold text-3xl">Core Sector Applications</h2>
            <ul className="space-y-3 pb-6 border-b border-[#030712]/15">
              {industry.typicalOperations.map((op) => (
                <li key={op} className="flex items-start gap-3 text-base text-[#030712]/85">
                  <Check className="w-5 h-5 text-[#4C1D95] shrink-0 mt-0.5" />
                  <span>{op}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 pt-2">
              <div className="font-mono text-xs uppercase tracking-wider text-[#030712]/60">
                Relevant Crane Rental Services
              </div>
              {relatedServices.map((rel) => (
                <AppLink
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="flex items-center justify-between p-4 bg-[#030712] text-white hover:bg-[#4C1D95] transition-colors"
                >
                  <span className="font-display font-bold text-base">{rel.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F7C800]" />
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

export function ProjectsOverviewPage() {
  const [filter, setFilter] = useState<string>('All Categories');
  const items =
    filter === 'All Categories'
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((p) => p.category === filter);

  return (
    <div>
      <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24 space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
            Industrial Project Portfolio
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0] max-w-4xl">
            SEE THE SCALE OF WHAT WE HELP MOVE.
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Each showcase record below represents one of our six core lifting domains and is transparently structured as
            a verified portfolio placeholder ready for company-authenticated photography and project logs.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                  filter === cat
                    ? 'bg-[#F7C800] text-[#030712] border-[#F7C800] font-semibold'
                    : 'text-white/75 border-white/20 hover:border-[#DCED31]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F1E] text-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((proj) => (
            <AppLink
              key={proj.slug}
              to={`/projects/${proj.slug}`}
              className="group border border-white/15 hover:border-[#F7C800] bg-[#030712] flex flex-col justify-between overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <IndustrialImage
                  src={proj.image}
                  alt={proj.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={proj.title}
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#DCED31]">
                    {proj.category}
                  </div>
                  <h2 className="font-display font-bold text-2xl group-hover:text-[#F7C800] transition-colors">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">{proj.scopeSummary}</p>
                </div>
                <div className="pt-4 border-t border-white/10 font-mono text-[11px] text-white/55 flex items-center justify-between gap-2">
                  <span>Illustrative Portfolio Slot</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F7C800]" />
                </div>
              </div>
            </AppLink>
          ))}
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = PROJECT_SHOWCASE.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="bg-[#030712] text-white py-28 px-6 text-center space-y-5">
        <h1 className="font-display font-extrabold text-4xl">Project Record Not Found</h1>
        <AppLink to="/projects" className="inline-flex items-center gap-2 bg-[#F7C800] text-[#030712] font-bold px-5 py-3 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </AppLink>
      </div>
    );
  }

  const relatedService = SERVICES.find((s) => s.slug === project.relatedServiceSlug);

  return (
    <div>
      <section className="bg-[#030712] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <AppLink to="/projects" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/65 hover:text-[#DCED31]">
            <ArrowLeft className="w-3.5 h-3.5" /> Industrial Project Gallery
          </AppLink>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
                {project.category}
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="inline-block border border-[#F7C800]/60 px-3.5 py-2 font-mono text-xs text-[#F7C800]">
                {project.placeholderNotice}
              </span>
            </div>
          </div>

          <div className="aspect-[21/10] border border-white/20 overflow-hidden">
            <IndustrialImage src={project.image} alt={project.imageAlt} wrapperClassName="w-full h-full" priority />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display font-bold text-2xl">Operational Lifting Scope</h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">{project.scopeSummary}</p>
            </div>
            <div className="lg:col-span-5 bg-[#0C1120] border border-[#4C1D95] p-6 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#DCED31]">
                Key Planning Priorities
              </div>
              <ul className="space-y-3">
                {project.planningFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                    <Check className="w-4 h-4 text-[#F7C800] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {relatedService && (
                <div className="pt-4 border-t border-white/10">
                  <AppLink
                    to={`/services/${relatedService.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#F7C800] hover:text-[#DCED31]"
                  >
                    <span>Related Service: {relatedService.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </AppLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}
