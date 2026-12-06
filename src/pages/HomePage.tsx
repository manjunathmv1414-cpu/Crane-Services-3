import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  IMAGES,
  INDUSTRIES,
  PROJECT_CATEGORIES,
  PROJECT_SHOWCASE,
  SERVICES,
  VALUE_PROPOSITIONS,
} from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from '../components/IndustrialImage';
import { InteractiveEngineeringLab } from '../components/InteractiveEngineeringLab';
import { EquipmentShowcase } from '../components/EquipmentShowcase';
import { ProjectJourneySection } from '../components/ProjectJourneySection';
import { EnquiryConfigurator } from '../components/EnquiryConfigurator';
import { FaqSection } from '../components/FaqSection';
import { ClosingCampaign } from '../components/ClosingCampaign';

const CHALLENGES = [
  {
    num: '01',
    statement: 'MOVE HEAVY MACHINERY.',
    context: 'Factory extraction, bay repositioning, and tight-clearance plant relocation.',
    image: IMAGES.machineryMove,
    alt: 'Heavy rigging technicians moving industrial machinery inside a concrete factory',
    cropStyle: 'object-center',
    serviceSlug: 'moving-industrial-machinery',
    diagramType: 'horizontal',
  },
  {
    num: '02',
    statement: 'POSITION STRUCTURAL COMPONENTS.',
    context: 'Elevated steel girder hoisting, roof trusses, and steady alignment during bolting.',
    image: IMAGES.structuralSteel,
    alt: 'Crane lifting structural steel girder onto commercial steel frame',
    cropStyle: 'object-top',
    serviceSlug: 'installing-structural-components',
    diagramType: 'elevated',
  },
  {
    num: '03',
    statement: 'HANDLE INDUSTRIAL EQUIPMENT.',
    context: 'Controlled offloading from low-loaders, yard staging, and warehouse material transfers.',
    image: IMAGES.warehouseHandling,
    alt: 'Mobile crane transferring heavy transformer onto a transport trailer at a warehouse yard',
    cropStyle: 'object-center',
    serviceSlug: 'loading-and-unloading-equipment',
    diagramType: 'transfer',
  },
  {
    num: '04',
    statement: 'SUPPORT COMPLEX PROJECTS.',
    context: 'Civil viaduct girders, utility infrastructure corridors, and multi-stage EPC builds.',
    image: IMAGES.infrastructureBridge,
    alt: 'Heavy cranes placing a precast viaduct bridge girder on a civil infrastructure site',
    cropStyle: 'object-center',
    serviceSlug: 'supporting-infrastructure-projects',
    diagramType: 'span',
  },
];

function ServiceDiagram({ index }: { index: number }) {
  // Unique crisp architectural SVG load-path diagram per selected service (0..7)
  const paths = [
    // 01 Construction vertical hoist
    <g key="0">
      <line x1="20" y1="74" x2="220" y2="74" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <path d="M40 74L115 16H175" stroke="#F7C800" strokeWidth="2.5" />
      <line x1="175" y1="16" x2="175" y2="48" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="155" y="48" width="40" height="14" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
      <path d="M175 68V64" stroke="#DCED31" strokeWidth="1.5" />
    </g>,
    // 02 Machinery indoor bay
    <g key="1">
      <rect x="20" y="14" width="200" height="60" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="20" y1="24" x2="220" y2="24" stroke="#F7C800" strokeWidth="2" />
      <line x1="85" y1="24" x2="85" y2="46" stroke="#DCED31" strokeWidth="1.5" />
      <line x1="155" y1="24" x2="155" y2="46" stroke="#DCED31" strokeWidth="1.5" />
      <rect x="70" y="46" width="100" height="22" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
      <path d="M55 58H185" stroke="#DCED31" strokeWidth="1" strokeDasharray="4 3" />
    </g>,
    // 03 Carrier loading & unloading
    <g key="2">
      <rect x="26" y="56" width="84" height="14" fill="#242631" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <circle cx="42" cy="72" r="5" fill="#F7C800" />
      <circle cx="94" cy="72" r="5" fill="#F7C800" />
      <path d="M68 48C95 22 145 22 172 48" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="152" y="52" width="42" height="18" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
    </g>,
    // 04 Structural installation
    <g key="3">
      <line x1="48" y1="22" x2="48" y2="74" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
      <line x1="192" y1="22" x2="192" y2="74" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
      <rect x="52" y="28" width="136" height="12" fill="#F7C800" />
      <line x1="88" y1="10" x2="88" y2="28" stroke="#DCED31" strokeWidth="1.5" />
      <line x1="152" y1="10" x2="152" y2="28" stroke="#DCED31" strokeWidth="1.5" />
    </g>,
    // 05 Heavy equipment relocation
    <g key="4">
      <rect x="24" y="48" width="38" height="22" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="176" y="48" width="38" height="22" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
      <path d="M43 44C75 14 165 14 195 44" stroke="#DCED31" strokeWidth="2" />
      <polygon points="195,44 187,39 191,33" fill="#DCED31" />
    </g>,
    // 06 Infrastructure span
    <g key="5">
      <rect x="44" y="42" width="18" height="32" fill="#242631" stroke="rgba(255,255,255,0.4)" />
      <rect x="178" y="42" width="18" height="32" fill="#242631" stroke="rgba(255,255,255,0.4)" />
      <rect x="34" y="30" width="172" height="12" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
      <line x1="78" y1="8" x2="78" y2="30" stroke="#DCED31" strokeWidth="1.5" />
      <line x1="162" y1="8" x2="162" y2="30" stroke="#DCED31" strokeWidth="1.5" />
    </g>,
    // 07 Factory & warehouse handling
    <g key="6">
      <rect x="24" y="46" width="26" height="26" fill="#242631" stroke="rgba(255,255,255,0.3)" />
      <rect x="58" y="46" width="26" height="26" fill="#242631" stroke="rgba(255,255,255,0.3)" />
      <rect x="150" y="34" width="44" height="38" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.5" />
      <line x1="172" y1="12" x2="172" y2="34" stroke="#DCED31" strokeWidth="2" />
      <line x1="24" y1="74" x2="216" y2="74" stroke="#F7C800" strokeWidth="1.5" />
    </g>,
    // 08 Machinery installation & seating
    <g key="7">
      <rect x="64" y="60" width="112" height="12" fill="#242631" stroke="#F7C800" strokeWidth="1.5" />
      <rect x="82" y="28" width="76" height="24" fill="#4C1D95" stroke="#DCED31" strokeWidth="1.5" />
      <line x1="120" y1="8" x2="120" y2="28" stroke="#F7C800" strokeWidth="2" />
      <line x1="94" y1="52" x2="94" y2="60" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="2 2" />
      <line x1="146" y1="52" x2="146" y2="60" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="2 2" />
    </g>,
  ];

  return (
    <svg viewBox="0 0 240 84" className="w-full max-w-[240px] h-auto" fill="none" aria-hidden="true">
      {paths[index % paths.length]}
    </svg>
  );
}

export function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeProjectCategory, setActiveProjectCategory] = useState<string>('All Categories');
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 700));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hookOffset = Math.min(72, Math.round(scrollY * 0.14));
  const activeService = SERVICES[activeServiceIdx];

  const filteredProjects =
    activeProjectCategory === 'All Categories'
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((p) => p.category === activeProjectCategory);

  const featuredIndustries = [
    INDUSTRIES[activeIndustryIdx],
    INDUSTRIES[(activeIndustryIdx + 1) % INDUSTRIES.length],
    INDUSTRIES[(activeIndustryIdx + 2) % INDUSTRIES.length],
  ];

  return (
    <div>
      {/* =====================================================================
          SECTION 02 — HERO: THE GEOMETRY OF HEAVY LIFTING
         ===================================================================== */}
      <section className="relative bg-[#030712] text-white overflow-hidden min-h-[calc(100vh-104px)] flex items-stretch border-b border-white/10">
        {/* Large Industrial Mobile Crane Photograph occupying ~65% right/spanning visual canvas */}
        <div className="absolute inset-0 lg:left-[34%]">
          <IndustrialImage
            src={IMAGES.heroMobileCrane}
            alt="Massive yellow and obsidian mobile crane hoisting a heavy steel structural beam on a construction site"
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover object-center"
            priority
            fallbackLabel="All-Terrain Mobile Crane Lift"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/70 lg:via-[#030712]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-[#030712]/30" />
        </div>

        {/* Oversized Abstract Architectural Crane Boom SVG bridging across image and dark text panel */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          {/* Structural diagonal boom beam crossing typography and photograph */}
          <line x1="180" y1="820" x2="940" y2="40" stroke="#F7C800" strokeWidth="2.5" opacity="0.72" />
          <line x1="210" y1="820" x2="970" y2="40" stroke="#4C1D95" strokeWidth="1.5" opacity="0.75" />
          {/* Engineering load-path horizontal axis */}
          <line x1="60" y1="670" x2="1180" y2="670" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <line x1="940" y1="40" x2="1180" y2="40" stroke="#DCED31" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.7" />

          {/* Scroll-reactive animated crane cable and forged hook graphic */}
          <g style={{ transform: `translateY(${hookOffset}px)`, transition: 'transform 120ms ease-out' }}>
            <line x1="1180" y1="-80" x2="1180" y2="270" stroke="#DCED31" strokeWidth="1.8" />
            <line x1="1186" y1="-80" x2="1186" y2="270" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
            <rect x="1169" y="270" width="28" height="34" fill="#F7C800" stroke="#030712" strokeWidth="2" />
            <path
              d="M1183 304V316C1183 326 1196 326 1196 315"
              stroke="#DCED31"
              strokeWidth="3"
              strokeLinecap="square"
            />
            {/* Load movement vector ticks */}
            <line x1="1183" y1="336" x2="1183" y2="470" stroke="#F7C800" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.65" />
            <circle cx="1183" cy="470" r="5" stroke="#DCED31" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Left Contrasting Obsidian Black Editorial Typography Panel */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24 flex flex-col justify-between">
          {/* Small Technical Label */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-10">
            <span className="inline-block w-2 h-2 bg-[#DCED31]" aria-hidden="true" />
            <span>HEAVY LIFTING</span>
            <span className="text-white/35" aria-hidden="true">|</span>
            <span>INDUSTRIAL SUPPORT</span>
            <span className="text-white/35" aria-hidden="true">|</span>
            <span>PROJECT SOLUTIONS</span>
          </div>

          <div className="max-w-2xl space-y-8">
            {/* Signal Yellow Geometric Framing Shape around Primary Headline */}
            <div className="relative pl-5 sm:pl-7 py-2">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-3 bg-[#F7C800]"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 w-16 h-3 bg-[#F7C800]"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-10 h-1.5 bg-[#4C1D95]"
              />

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[68px] tracking-tight leading-[0.98] text-white">
                <span className="block">WE LIFT THE WEIGHT.</span>
                <span className="block text-[#F7C800] mt-1">YOU MOVE FORWARD.</span>
              </h1>
            </div>

            <p className="text-white/85 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl bg-[#030712]/70 lg:bg-transparent p-4 lg:p-0">
              Specialist crane rental and heavy lifting support for construction, infrastructure, industrial machinery,
              and complex equipment movement.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2.5 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-extrabold text-sm sm:text-base px-7 py-4 transition-colors"
              >
                <span>Plan Your Lift</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </AppLink>

              <a
                href="#service-discovery"
                className="inline-flex items-center gap-2.5 bg-[#030712]/85 hover:bg-[#4C1D95] border border-white/35 hover:border-[#DCED31] text-white font-display font-bold text-sm sm:text-base px-7 py-4 transition-colors"
              >
                <span>Discover Our Capabilities</span>
                <ArrowDownRight className="w-4 h-4 shrink-0 text-[#DCED31]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom Load-Path Technical Index Bar */}
          <div className="mt-14 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl text-xs font-mono text-white/75">
            <div className="flex items-center gap-3">
              <span className="text-[#F7C800] tabular-nums">01</span>
              <span>Construction &amp; Structural Erection</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#F7C800] tabular-nums">02</span>
              <span>Factory &amp; Machinery Relocation</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#F7C800] tabular-nums">03</span>
              <span>Infrastructure &amp; EPC Coordination</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — THE CHALLENGE WALL: EVERY LIFT HAS A PURPOSE
         ===================================================================== */}
      <section
        id="challenge-wall"
        aria-labelledby="challenge-wall-heading"
        className="relative bg-[#030712] text-white blueprint-grid-dark border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-4">
                <span>03</span>
                <span aria-hidden="true">/</span>
                <span>Every Lift Has a Purpose</span>
              </div>
              <h2
                id="challenge-wall-heading"
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[56px] tracking-tight leading-[1.02]"
              >
                WHEN THE LOAD IS HEAVY, THE DETAILS MATTER.
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-white/75 text-base leading-relaxed">
                Every project has different lifting requirements. Understanding the material, location, access
                conditions, and intended operation is essential when planning the right lifting support.
              </p>
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#F7C800] hover:text-[#DCED31] transition-colors"
              >
                <span>Discuss Your Lifting Challenge</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          {/* 4 Monumental Typographic Challenge Rows — Each with Unique Architectural Crop & Purple Geometry */}
          <div className="divide-y divide-white/15 border-y border-white/15">
            {CHALLENGES.map((item, idx) => (
              <AppLink
                key={item.num}
                to={`/services/${item.serviceSlug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 lg:py-10 items-center transition-colors hover:bg-white/[0.03]"
              >
                {/* Oversized Yellow Number + Purple Geometric Corner */}
                <div className="lg:col-span-2 flex items-center gap-4">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl text-[#F7C800] tabular-nums">
                    {item.num}
                  </span>
                  <span className="w-8 h-1 bg-[#4C1D95] group-hover:w-12 group-hover:bg-[#DCED31] transition-all" />
                </div>

                {/* Oversized Statement Typography */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-white group-hover:text-[#F7C800] transition-colors">
                    {item.statement}
                  </h3>
                  <p className="text-sm sm:text-base text-white/70 max-w-xl">{item.context}</p>
                </div>

                {/* Distinct Architectural Photographic Crop per Row */}
                <div className="lg:col-span-3">
                  <div
                    className={`relative overflow-hidden border border-[#4C1D95]/70 group-hover:border-[#DCED31] transition-colors ${
                      idx === 0
                        ? 'aspect-[16/9]'
                        : idx === 1
                          ? 'aspect-[4/3]'
                          : idx === 2
                            ? 'aspect-[21/10]'
                            : 'aspect-[16/9]'
                    }`}
                  >
                    <IndustrialImage
                      src={item.image}
                      alt={item.alt}
                      wrapperClassName="w-full h-full"
                      className={`w-full h-full object-cover ${item.cropStyle} grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300`}
                      fallbackLabel={item.statement}
                    />
                    <div
                      className="absolute inset-0 bg-[#4C1D95]/20 mix-blend-multiply pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Action Arrow */}
                <div className="lg:col-span-1 flex lg:justify-end">
                  <span className="w-11 h-11 border border-white/20 group-hover:bg-[#F7C800] group-hover:border-[#F7C800] group-hover:text-[#030712] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — SERVICE DISCOVERY: CHOOSE YOUR LIFTING OPERATION
         ===================================================================== */}
      <section
        id="service-discovery"
        aria-labelledby="service-discovery-heading"
        className="bg-[#F3F4F6] text-[#030712] border-b border-[#030712]/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#4C1D95] font-semibold mb-3">
                <span>04</span>
                <span aria-hidden="true">/</span>
                <span>Service Discovery</span>
              </div>
              <h2
                id="service-discovery-heading"
                className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.04]"
              >
                Choose Your Lifting Operation.
              </h2>
            </div>

            <AppLink
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#030712] hover:text-[#4C1D95] font-semibold"
            >
              <span>View All 8 Dedicated Service Pages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          {/* Asymmetrical Horizontal Composition: Left Vertical Index (5 cols) + Right Dynamic Feature Stage (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Vertical Numbered Service Index */}
            <div className="lg:col-span-5 border-t border-[#030712]/20 divide-y divide-[#030712]/15">
              {SERVICES.map((service, idx) => {
                const selected = idx === activeServiceIdx;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full px-4 py-4 text-left flex items-center justify-between gap-4 transition-colors ${
                      selected
                        ? 'bg-[#030712] text-white'
                        : 'bg-transparent text-[#030712] hover:bg-[#030712]/5'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums font-semibold shrink-0 ${
                          selected ? 'text-[#DCED31]' : 'text-[#4C1D95]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="font-display font-bold text-base sm:text-lg leading-snug truncate">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        selected ? 'text-[#F7C800] translate-x-0.5' : 'text-[#030712]/35'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Large Dynamic Industrial Visual + Technical Illustration + Enquiry Action */}
            <div className="lg:col-span-7 bg-[#030712] text-white border border-[#030712] flex flex-col justify-between">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <IndustrialImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackLabel={activeService.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/25 to-transparent" />
                <div className="absolute top-5 left-5 bg-[#F7C800] text-[#030712] font-mono text-xs font-semibold px-3 py-1.5 tabular-nums">
                  OPERATION {activeService.number}
                </div>
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DCED31] mb-1">
                      {activeService.technicalAxisLabel}
                    </div>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {activeService.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-1">
                <div className="md:col-span-7 space-y-4">
                  <p className="text-white/85 text-base leading-relaxed">{activeService.summary}</p>
                  <p className="text-white/65 text-sm leading-relaxed">{activeService.heroStatement}</p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <AppLink
                      to={`/services/${activeService.slug}`}
                      className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-5 py-3 transition-colors"
                    >
                      <span>Explore Service Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </AppLink>
                    <AppLink
                      to="/quote"
                      service={activeService.shortLabel}
                      className="inline-flex items-center gap-2 border border-white/25 hover:border-[#DCED31] text-white hover:text-[#DCED31] font-medium text-sm px-5 py-3 transition-colors"
                    >
                      <span>Enquire for This Lift</span>
                    </AppLink>
                  </div>
                </div>

                {/* Live Switching Technical Blueprint Illustration */}
                <div className="md:col-span-5 bg-[#0C1120] border border-[#4C1D95]/70 p-4 flex flex-col items-center justify-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 mb-2 self-start">
                    Load-Path Schematic
                  </div>
                  <ServiceDiagram index={activeServiceIdx} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — INTERACTIVE ENGINEERING LAB
         ===================================================================== */}
      <InteractiveEngineeringLab />

      {/* =====================================================================
          SECTION 06 — INDUSTRIES THROUGH VISUAL STORYTELLING (MAGAZINE LAYOUT)
         ===================================================================== */}
      <section
        id="industries-showcase"
        aria-labelledby="industries-heading"
        className="bg-[#FFFFFF] text-[#030712] border-b border-[#030712]/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#4C1D95] font-semibold mb-4">
                <span>06</span>
                <span aria-hidden="true">/</span>
                <span>Industries Through Visual Storytelling</span>
              </div>
              <h2
                id="industries-heading"
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.02]"
              >
                POWERING MOVEMENT ACROSS INDUSTRIES.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-[#030712]/75 text-base leading-relaxed lg:text-right max-w-md">
                Tailored crane rental coordination across six core construction, manufacturing, logistics, and civil
                engineering sectors.
              </p>
              <AppLink
                to="/industries"
                className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#4C1D95] hover:text-[#030712] transition-colors"
              >
                <span>Explore All Six Industry Sectors</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          {/* Staggered Magazine Editorial Composition: 1 Full-Height Image + 2 Overlapping Purple-Framed Images + Vertical Labels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
            {/* Full-Height Anchor Editorial Photograph (6 cols) */}
            <div className="lg:col-span-6 relative min-h-[460px] lg:min-h-[600px] border-2 border-[#4C1D95] bg-[#030712] group overflow-hidden">
              <IndustrialImage
                src={featuredIndustries[0].image}
                alt={featuredIndustries[0].imageAlt}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                fallbackLabel={featuredIndustries[0].title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/30 to-transparent" />

              {/* Large Vertical Industry Label */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-6 right-5 font-display font-extrabold text-xs tracking-[0.28em] text-[#F7C800]"
                style={{ writingMode: 'vertical-rl' }}
              >
                {featuredIndustries[0].verticalLabel}
              </div>

              <div className="absolute top-6 left-6 bg-[#F7C800] text-[#030712] font-display font-extrabold text-xl px-3.5 py-1.5 tabular-nums">
                {featuredIndustries[0].number}
              </div>

              <div className="absolute bottom-6 left-6 right-12 text-white space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DCED31]">
                  Featured Sector
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                  {featuredIndustries[0].title}
                </h3>
                <p className="text-sm text-white/80 max-w-md">{featuredIndustries[0].caption}</p>
                <AppLink
                  to={`/industries/${featuredIndustries[0].slug}`}
                  className="inline-flex items-center gap-2 pt-2 font-display font-bold text-sm text-[#F7C800] hover:text-[#DCED31]"
                >
                  <span>View Sector Applications</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            {/* Right 6 Cols: Two Overlapping Purple-Framed Editorial Images + Sector Switcher */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                {/* Overlapping Image 1 */}
                <AppLink
                  to={`/industries/${featuredIndustries[1].slug}`}
                  className="sm:col-span-7 group block border-2 border-[#4C1D95] bg-[#030712] overflow-hidden relative"
                >
                  <div className="aspect-[4/3] relative">
                    <IndustrialImage
                      src={featuredIndustries[1].image}
                      alt={featuredIndustries[1].imageAlt}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={featuredIndustries[1].title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-[#F7C800] text-[#030712] font-mono font-bold text-xs px-2.5 py-1 tabular-nums">
                      {featuredIndustries[1].number}
                    </span>
                  </div>
                  <div className="p-4 text-white">
                    <div className="font-display font-bold text-lg group-hover:text-[#F7C800] transition-colors">
                      {featuredIndustries[1].title}
                    </div>
                    <p className="text-xs text-white/70 mt-1">{featuredIndustries[1].caption}</p>
                  </div>
                </AppLink>

                {/* Overlapping Image 2 (Staggered downward on desktop) */}
                <AppLink
                  to={`/industries/${featuredIndustries[2].slug}`}
                  className="sm:col-span-5 sm:mt-12 group block border-2 border-[#4C1D95] bg-[#E9E2F5] overflow-hidden relative"
                >
                  <div className="aspect-[3/4] relative">
                    <IndustrialImage
                      src={featuredIndustries[2].image}
                      alt={featuredIndustries[2].imageAlt}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={featuredIndustries[2].title}
                    />
                    <span className="absolute top-3 left-3 bg-[#030712] text-[#F7C800] font-mono font-bold text-xs px-2.5 py-1 tabular-nums">
                      {featuredIndustries[2].number}
                    </span>
                  </div>
                  <div className="p-4 text-[#030712]">
                    <div className="font-display font-bold text-base group-hover:text-[#4C1D95] transition-colors">
                      {featuredIndustries[2].title}
                    </div>
                    <p className="font-mono text-[11px] text-[#030712]/70 mt-1">
                      {featuredIndustries[2].verticalLabel}
                    </p>
                  </div>
                </AppLink>
              </div>

              {/* Complete 6-Industry Index Selector Bar */}
              <div className="border-t-2 border-[#030712] pt-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4C1D95] font-semibold mb-3">
                  Select Any Industry Sector
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {INDUSTRIES.map((ind, idx) => {
                    const active = idx === activeIndustryIdx;
                    return (
                      <div
                        key={ind.slug}
                        className="flex items-center justify-between gap-2 py-2 border-b border-[#030712]/15"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveIndustryIdx(idx)}
                          className={`text-left flex items-center gap-3 text-sm font-medium transition-colors ${
                            active ? 'text-[#4C1D95] font-bold' : 'text-[#030712]/80 hover:text-[#030712]'
                          }`}
                        >
                          <span className="font-mono text-xs tabular-nums text-[#030712]/50">{ind.number}</span>
                          <span>{ind.title}</span>
                        </button>
                        <AppLink
                          to={`/industries/${ind.slug}`}
                          aria-label={`Open ${ind.title} page`}
                          className="text-[#030712]/60 hover:text-[#4C1D95] p-1"
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </AppLink>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — EQUIPMENT & OPERATIONAL CAPABILITIES
         ===================================================================== */}
      <EquipmentShowcase />

      {/* =====================================================================
          SECTION 08 — PROJECT JOURNEY: FROM SITE TO SUCCESSFUL LIFT
         ===================================================================== */}
      <ProjectJourneySection />

      {/* =====================================================================
          SECTION 09 — INDUSTRIAL PROJECT GALLERY (ASYMMETRIC IMAGE WALL)
         ===================================================================== */}
      <section
        id="project-gallery"
        aria-labelledby="project-gallery-heading"
        className="bg-[#0B0F1E] text-white border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-4">
                <span>09</span>
                <span aria-hidden="true">/</span>
                <span>Industrial Project Gallery</span>
              </div>
              <h2
                id="project-gallery-heading"
                className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.03]"
              >
                SEE THE SCALE OF WHAT WE HELP MOVE.
              </h2>
            </div>

            <div className="space-y-2 lg:text-right max-w-md">
              <p className="text-xs font-mono text-white/60 leading-relaxed">
                Portfolio frames below illustrate core lifting categories and are clearly marked as verified placeholder
                records ready for company-authenticated project photographs.
              </p>
              <AppLink
                to="/projects"
                className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#F7C800] hover:text-[#DCED31]"
              >
                <span>Open Full Project Portfolio</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-white/10">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeProjectCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveProjectCategory(category)}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#F7C800] text-[#030712] border-[#F7C800] font-semibold'
                      : 'bg-transparent text-white/75 border-white/15 hover:border-[#DCED31] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Architectural Image Wall (Landscape + Narrow Vertical + Square + Wide) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filteredProjects.slice(0, 4).map((project, idx) => {
              const colSpan =
                filteredProjects.length === 1
                  ? 'md:col-span-12 aspect-[21/9]'
                  : idx === 0
                    ? 'md:col-span-8 aspect-[16/10]'
                    : idx === 1
                      ? 'md:col-span-4 aspect-[3/4] md:aspect-auto'
                      : idx === 2
                        ? 'md:col-span-5 aspect-square md:aspect-[4/3]'
                        : 'md:col-span-7 aspect-[16/9]';

              return (
                <AppLink
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className={`group relative overflow-hidden border border-white/15 hover:border-[#F7C800] bg-[#030712] flex flex-col justify-end min-h-[280px] ${colSpan}`}
                >
                  <IndustrialImage
                    src={project.image}
                    alt={project.imageAlt}
                    wrapperClassName="absolute inset-0 w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={project.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/35 to-transparent" />

                  <div className="relative z-10 p-5 sm:p-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#DCED31]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">/</span>
                      <span className="text-white/60">Verified Slot</span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#F7C800] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-white/75 line-clamp-2 max-w-lg">{project.scopeSummary}</p>
                  </div>
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — WHY CHOOSE OUR CRANE RENTAL SERVICES (INDUSTRIAL BROWN)
         ===================================================================== */}
      <section
        id="why-choose-us"
        aria-labelledby="why-choose-heading"
        className="bg-[#6B504C] text-white border-t border-white/15"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left Side: Large Industrial Photograph + Headline Anchor */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#F7C800]">
                  <span>10</span>
                  <span aria-hidden="true">/</span>
                  <span>Why Work With Kronverk</span>
                </div>
                <h2
                  id="why-choose-heading"
                  className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.03]"
                >
                  BUILT AROUND YOUR PROJECT REQUIREMENTS.
                </h2>
                <p className="text-white/85 text-base leading-relaxed">
                  Practical industrial lifting relies on clear engineering communication, honest requirement assessment,
                  and punctual site coordination—never inflated claims.
                </p>
              </div>

              <div className="relative flex-1 min-h-[320px] border-2 border-[#030712] overflow-hidden">
                <IndustrialImage
                  src={IMAGES.craneHookDetail}
                  alt="Heavy forged steel crane hook and braided lifting cables in industrial lighting"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackLabel="Heavy Lifting Hardware"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[#030712]/85 px-5 py-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#DCED31]">
                    Direct Operational Accountability
                  </span>
                  <AppLink
                    to="/company"
                    className="font-display font-bold text-xs text-[#F7C800] hover:text-white inline-flex items-center gap-1"
                  >
                    <span>About Our Company</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </div>

            {/* Right Side: 6 Vertically Arranged Value Propositions with Oversized Yellow Numbers & Purple Separators */}
            <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-[#4C1D95]/60 border-y border-[#4C1D95]/60 bg-[#5A423F]/45 px-6 sm:px-8">
              {VALUE_PROPOSITIONS.map((prop) => (
                <div key={prop.number} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <div className="sm:col-span-2 font-display font-extrabold text-3xl sm:text-4xl text-[#F7C800] tabular-nums leading-none">
                    {prop.number}
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display font-bold text-xl text-white">{prop.title}</h3>
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed">{prop.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — PROJECT ENQUIRY: CONFIGURE YOUR REQUIREMENT
         ===================================================================== */}
      <section
        id="enquiry-planner"
        aria-label="Project Enquiry Planner"
        className="bg-[#030712] blueprint-grid-dark py-20 lg:py-28 border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <EnquiryConfigurator />
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 — FAQ: CLEAR ANSWERS BEFORE THE LIFT
         ===================================================================== */}
      <FaqSection />

      {/* =====================================================================
          SECTION 13 — CLOSING CAMPAIGN: MAKE THE NEXT MOVE
         ===================================================================== */}
      <ClosingCampaign />
    </div>
  );
}
