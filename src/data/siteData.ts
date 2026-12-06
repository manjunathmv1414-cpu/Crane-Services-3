import heroMobileCrane from '../assets/images/hero_mobile_crane_1795369742786.jpg';
import machineryMove from '../assets/images/service_machinery_move_1795369745590.jpg';
import structuralSteel from '../assets/images/service_structural_steel_1795369758085.jpg';
import infrastructureBridge from '../assets/images/service_infrastructure_bridge_1795369741980.jpg';
import warehouseHandling from '../assets/images/service_warehouse_handling_1795369741887.jpg';
import craneHookDetail from '../assets/images/crane_hook_detail_1795369745337.jpg';
import equipmentFleetYard from '../assets/images/equipment_fleet_yard_1795369743119.jpg';
import closingSilhouette from '../assets/images/closing_crane_silhouette_1795369742994.jpg';

export const IMAGES = {
  heroMobileCrane,
  machineryMove,
  structuralSteel,
  infrastructureBridge,
  warehouseHandling,
  craneHookDetail,
  equipmentFleetYard,
  closingSilhouette,
} as const;

export const COMPANY_INFO = {
  name: 'Kronverk Heavy Lifting',
  wordmark: 'KRONVERK',
  tagline: 'Specialist crane rental and heavy lifting support for construction, infrastructure, industrial machinery, and complex equipment movement.',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  email: 'enquiries@kronverk-lifting.example',
  address: 'Industrial Operations Yard, Sector 4 — Update with Verified Office Address',
  hours: 'Project Enquiry & Scheduling Desk: Mon–Sat',
};

export type ServiceLayoutVariant =
  | 'split-blueprint'
  | 'monolith-dossier'
  | 'asymmetric-editorial'
  | 'structural-grid'
  | 'industrial-brown-split'
  | 'infrastructure-panoramic'
  | 'warehouse-matrix'
  | 'precision-alignment';

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  heroStatement: string;
  extendedOverview: string;
  image: string;
  imageAlt: string;
  layoutVariant: ServiceLayoutVariant;
  technicalAxisLabel: string;
  applications: string[];
  considerations: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'lifting-heavy-construction-materials',
    title: 'Lifting Heavy Construction Materials',
    shortLabel: 'Construction Material Lifting',
    summary:
      'Crane rental support for lifting and positioning heavy construction materials at building sites and development projects.',
    heroStatement: 'Controlled vertical and horizontal transfer of bulk structural supplies across active building sites.',
    extendedOverview:
      'Active construction sites demand dependable lifting coordination so steel bundles, precast panels, mechanical units, and formwork reach exact staging zones without disrupting adjacent trades. We align crane deployment with site layout, delivery windows, and clear lifting paths.',
    image: IMAGES.heroMobileCrane,
    imageAlt: 'All-terrain mobile crane lifting a heavy steel girder over an active urban construction site',
    layoutVariant: 'split-blueprint',
    technicalAxisLabel: 'Vertical Material Hoist & Staging Path',
    applications: [
      'Hoisting precast concrete elements and architectural panels to upper floor slabs',
      'Transferring structural rebar bundles, timber trusses, and heavy masonry packs',
      'Positioning rooftop HVAC chillers, generators, and building service plant',
      'Supporting multi-level commercial, residential, and mixed-use construction sequences',
    ],
    considerations: [
      {
        title: 'Site Access & Ground Bearing',
        detail: 'Confirming vehicle entry widths, overhead clearances, and outrigger pad bearing surfaces prior to crane arrival.',
      },
      {
        title: 'Delivery & Staging Coordination',
        detail: 'Aligning flatbed transport arrival with hook availability to minimize street or laydown congestion.',
      },
      {
        title: 'Pick Radius & Obstructions',
        detail: 'Reviewing distance from crane center pin to final placement zone, including nearby scaffolding or adjacent structures.',
      },
    ],
    faqs: [
      {
        q: 'What construction materials can be lifted with your crane rental support?',
        a: 'Support covers heavy building materials including precast panels, steel bundles, roof trusses, formwork assemblies, and building service equipment matched to project requirements.',
      },
      {
        q: 'What information helps assess a construction site lift?',
        a: 'Share approximate material weights, dimensions, pick-to-set horizontal distance, target elevation, and photos of crane setup access.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'loading-and-unloading-equipment', 'supporting-infrastructure-projects'],
    seoTitle: 'Lifting Heavy Construction Materials | Crane Rental — Kronverk',
    seoDescription:
      'Crane rental support for lifting and positioning heavy construction materials at building sites and commercial development projects.',
  },
  {
    number: '02',
    slug: 'moving-industrial-machinery',
    title: 'Moving Industrial Machinery',
    shortLabel: 'Machinery Movement',
    summary:
      'Lifting and movement assistance for industrial machinery within factories, manufacturing facilities, and other project locations.',
    heroStatement: 'Measured lifting and relocation support for high-value production equipment inside active industrial facilities.',
    extendedOverview:
      'Moving industrial machinery requires deliberate coordination around floor tolerances, overhead obstructions, utility lines, and tight production corridors. We assist plant engineers and industrial teams with planned lifting support for machine extraction, internal transfer, and bay repositioning.',
    image: IMAGES.machineryMove,
    imageAlt: 'Rigging crew positioning a heavy industrial manufacturing machine inside a concrete factory bay',
    layoutVariant: 'monolith-dossier',
    technicalAxisLabel: 'Confined-Bay Machinery Transfer',
    applications: [
      'Internal production line reconfiguration inside manufacturing plants',
      'Extracting legacy presses, lathes, and injection molding machines for replacement',
      'Transferring heavy CNC machining centers between bays or storage zones',
      'Coordinating lifts around existing overhead bridge cranes and building columns',
    ],
    considerations: [
      {
        title: 'Overhead & Doorway Clearance',
        detail: 'Verifying roof truss heights, pipe racks, roller shutter dimensions, and turning radii along the travel route.',
      },
      {
        title: 'Center of Gravity & Rigging Points',
        detail: 'Confirming OEM lifting lugs, spreader beam requirements, and balanced sling geometry for asymmetric machinery.',
      },
      {
        title: 'Production Window Alignment',
        detail: 'Scheduling lifting operations during planned maintenance shutdowns or low-traffic shift transitions.',
      },
    ],
    faqs: [
      {
        q: 'Can you assist with moving machinery inside an existing factory?',
        a: 'Yes. We review internal clearance, access doors, and lifting points to plan appropriate crane and lifting support for factory environments.',
      },
      {
        q: 'Should OEM machine drawings be shared before the lift?',
        a: 'Sharing manufacturer weight sheets, lifting point diagrams, or photographs helps determine proper rigging and equipment setup.',
      },
    ],
    relatedSlugs: ['relocating-heavy-equipment', 'machinery-installation-and-positioning', 'handling-materials-at-factories-and-warehouses'],
    seoTitle: 'Moving Industrial Machinery | Heavy Lifting Support — Kronverk',
    seoDescription:
      'Lifting and movement assistance for industrial machinery within factories, manufacturing plants, and industrial project sites.',
  },
  {
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortLabel: 'Loading & Unloading',
    summary:
      'Support for loading and unloading heavy equipment, industrial components, and construction materials.',
    heroStatement: 'Direct crane-to-transport transfer for heavy cargo arriving at or departing from industrial yards and project sites.',
    extendedOverview:
      'When heavy assemblies arrive by low-loader, flatbed, or open-top container, safe offloading requires matched crane setup and disciplined staging. We provide scheduled loading and unloading support so transport schedules stay moving and equipment transfers smoothly between carrier and ground.',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Mobile crane lifting an industrial power transformer off a low-loader transport trailer',
    layoutVariant: 'asymmetric-editorial',
    technicalAxisLabel: 'Carrier-to-Pad Load Transfer',
    applications: [
      'Offloading heavy transformers, switchgear enclosures, and industrial compressors from flatbeds',
      'Loading fabricated steelwork and modular skids for outbound project dispatch',
      'De-vanning or transferring heavy crated machinery from open-top transport units',
      'Staging incoming project equipment directly onto designated yard plinths or trailers',
    ],
    considerations: [
      {
        title: 'Transport Scheduling',
        detail: 'Synchronizing crane setup ahead of carrier arrival to reduce trailer waiting time at site gates.',
      },
      {
        title: 'Sling & Shackle Compatibility',
        detail: 'Checking crate lifting points, spreader bar clearances, and load protection needs before unhooking transport tie-downs.',
      },
      {
        title: 'Laydown Surface Preparation',
        detail: 'Ensuring timber dunnage, steel plates, or receiving foundations are ready before the lift commences.',
      },
    ],
    faqs: [
      {
        q: 'Can we book a crane solely for unloading a single machinery delivery?',
        a: 'Yes. You can submit an enquiry for dedicated loading or unloading assistance matched to your scheduled transport window.',
      },
      {
        q: 'What details are needed for a loading or unloading quote?',
        a: 'Provide the item weight, dimensions, trailer type, site address, and expected carrier arrival date.',
      },
    ],
    relatedSlugs: ['handling-materials-at-factories-and-warehouses', 'lifting-heavy-construction-materials', 'relocating-heavy-equipment'],
    seoTitle: 'Loading & Unloading Heavy Equipment | Crane Rental — Kronverk',
    seoDescription:
      'Dedicated crane rental support for loading and unloading heavy equipment, industrial components, and bulk construction materials.',
  },
  {
    number: '04',
    slug: 'installing-structural-components',
    title: 'Installing Structural Components',
    shortLabel: 'Structural Installation',
    summary:
      'Lifting and positioning assistance for structural steel, large construction elements, and other structural components.',
    heroStatement: 'Steady elevation and millimeter-focused holding while structural crews secure primary steel and precast assemblies.',
    extendedOverview:
      'Structural erection relies on smooth hoist control, accurate boom positioning, and continuous communication between crane operator and steel erectors. We support commercial, industrial, and architectural builds requiring disciplined placement of columns, girders, roof trusses, and precast structural units.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane lifting a heavy structural steel I-beam into position with steelworkers on a multi-story structure',
    layoutVariant: 'structural-grid',
    technicalAxisLabel: 'Structural Erection & Hold Envelope',
    applications: [
      'Erecting primary structural steel columns, portal frames, and long-span roof trusses',
      'Setting precast concrete beams, stair cores, and double-tee deck units',
      'Hoisting architectural curtain-wall megapanels and steel canopy frames',
      'Holding heavy structural assemblies steadily during bolting and alignment',
    ],
    considerations: [
      {
        title: 'Erection Sequence Planning',
        detail: 'Ordering picks cleanly from laydown zone to structural bay so the crane operates within clear sightlines and safe radii.',
      },
      {
        title: 'Wind & Environmental Conditions',
        detail: 'Evaluating sail area of wide structural panels and roof trusses against site wind conditions prior to hoisting.',
      },
      {
        title: 'Tagline & Crew Communication',
        detail: 'Establishing clear radio or hand-signal protocols between rigging crews, erectors, and the crane cab.',
      },
    ],
    faqs: [
      {
        q: 'Do you support multi-day structural steel erection schedules?',
        a: 'Yes. Share your erection timeline and structural component details so we can discuss crane scheduling aligned with your steel crew.',
      },
      {
        q: 'What should our structural contractor prepare before crane mobilization?',
        a: 'Confirm compacted crane standing areas, component laydown zones, piece weights, and the farthest installation radius.',
      },
    ],
    relatedSlugs: ['lifting-heavy-construction-materials', 'supporting-infrastructure-projects', 'machinery-installation-and-positioning'],
    seoTitle: 'Installing Structural Components | Structural Crane Rental — Kronverk',
    seoDescription:
      'Crane rental and precision lifting assistance for structural steel beams, trusses, precast concrete elements, and commercial builds.',
  },
  {
    number: '05',
    slug: 'relocating-heavy-equipment',
    title: 'Relocating Heavy Equipment',
    shortLabel: 'Heavy Equipment Relocation',
    summary:
      'Crane rental support for relocating heavy equipment and machinery that requires specialised lifting and positioning.',
    heroStatement: 'Coordinated extraction, transfer, and resettlement of heavy industrial assets between sites or operational pads.',
    extendedOverview:
      'Relocating heavy equipment involves more than a single pick—it links decommissioning access, controlled extraction, transport loading, and placement at the destination facility. We coordinate crane support at origin, destination, or both ends of an industrial relocation.',
    image: IMAGES.craneHookDetail,
    imageAlt: 'Heavy forged steel crane hook block and braided steel wire ropes rigged for heavy equipment relocation',
    layoutVariant: 'industrial-brown-split',
    technicalAxisLabel: 'Origin-to-Destination Asset Transfer',
    applications: [
      'Relocating industrial boilers, chillers, silos, and process vessels between facilities',
      'Moving heavy quarry, workshop, or fabrication plant to newly commissioned premises',
      'Extracting oversized equipment through temporary roof hatches or structural wall openings',
      'Coordinating dual-site crane availability for origin loading and destination placement',
    ],
    considerations: [
      {
        title: 'Dual-Site Condition Review',
        detail: 'Assessing ground conditions, overhead clearance, and crane positioning at both departure and receiving locations.',
      },
      {
        title: 'Equipment Preparation',
        detail: 'Confirming fluid drainage, mechanical disconnection, and removal of fragile external manifolds prior to rigging.',
      },
      {
        title: 'Route & Rigging Hardware',
        detail: 'Selecting lifting beams, shackles, and protective rigging suitable for the asset geometry.',
      },
    ],
    faqs: [
      {
        q: 'Can you support both loading at the old site and unloading at the new facility?',
        a: 'Yes. Let us know both locations, equipment details, and target dates so we can coordinate lifting support across the relocation.',
      },
      {
        q: 'How far in advance should heavy equipment relocation be discussed?',
        a: 'Early discussion allows thorough review of site access, load specifications, and scheduling windows at both sites.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    seoTitle: 'Relocating Heavy Equipment | Specialized Crane Support — Kronverk',
    seoDescription:
      'Crane rental support for relocating heavy industrial equipment and machinery requiring specialized lifting and positioning.',
  },
  {
    number: '06',
    slug: 'supporting-infrastructure-projects',
    title: 'Supporting Infrastructure Projects',
    shortLabel: 'Infrastructure Support',
    summary:
      'Heavy lifting and crane rental assistance for infrastructure development and engineering projects.',
    heroStatement: 'Engineered lifting support tailored to civil corridors, bridges, utilities, and public infrastructure delivery.',
    extendedOverview:
      'Infrastructure development places strict demands on scheduling discipline, corridor access, and load control. We work alongside civil engineers, utility contractors, and EPC project teams to support girder placement, culvert installation, substation equipment lifts, and transport infrastructure works.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy cranes hoisting a precast concrete viaduct bridge girder between concrete piers on a civil infrastructure site',
    layoutVariant: 'infrastructure-panoramic',
    technicalAxisLabel: 'Civil Corridor & Span Placement',
    applications: [
      'Positioning precast bridge girders, box culverts, and retaining wall units',
      'Installing power substation transformers, utility vaults, and pumping station assemblies',
      'Supporting rail, roadway, port, and water-treatment civil engineering works',
      'Executing night-window or lane-closure lifts aligned with traffic management plans',
    ],
    considerations: [
      {
        title: 'Corridor & Closure Windows',
        detail: 'Structuring mobilization, setup, lift execution, and demobilization tightly within permitted highway or utility closures.',
      },
      {
        title: 'Subgrade & Matting Assessment',
        detail: 'Evaluating embankments, bridges, buried utilities, and ground-load distribution requirements.',
      },
      {
        title: 'Multi-Stakeholder Coordination',
        detail: 'Aligning lifting schedules with civil project managers, haulage teams, and site safety supervisors.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with EPC contractors and civil engineering teams?',
        a: 'Yes. We collaborate directly with EPC project managers, civil contractors, and site engineers during requirement assessment and scheduling.',
      },
      {
        q: 'Can lifting support be coordinated for scheduled night or weekend infrastructure closures?',
        a: 'Share your project schedule and access window in your enquiry so we can discuss coordination options.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'lifting-heavy-construction-materials', 'relocating-heavy-equipment'],
    seoTitle: 'Infrastructure Project Crane Rental | Civil Heavy Lifting — Kronverk',
    seoDescription:
      'Heavy lifting and crane rental assistance for civil infrastructure projects, bridges, utilities, and EPC engineering developments.',
  },
  {
    number: '07',
    slug: 'handling-materials-at-factories-and-warehouses',
    title: 'Handling Materials at Factories and Warehouses',
    shortLabel: 'Factory & Warehouse Handling',
    summary:
      'Material handling support for industrial facilities, factories, warehouses, and storage environments.',
    heroStatement: 'Practical crane support for high-mass inventory, heavy tooling, and oversized storage transfers in active facilities.',
    extendedOverview:
      'When cargo exceeds standard forklift limits or requires overhead positioning in tight yards and warehouse aprons, dedicated crane support bridges the gap. We assist warehouse operators and factory logistics teams with safe handling of raw steel coils, heavy dies, crated exports, and bulk industrial stock.',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Mobile crane operating at a modern industrial warehouse yard to handle heavy industrial equipment',
    layoutVariant: 'warehouse-matrix',
    technicalAxisLabel: 'Facility Yard & Bay Material Flow',
    applications: [
      'Handling oversized steel stock, heavy molds, dies, and industrial reels beyond forklift capacity',
      'Transferring heavy crated shipments between storage yards and outbound transport',
      'Repositioning mezzanine steelwork, racking components, and warehouse handling systems',
      'Supporting periodic plant turnarounds, inventory reorganization, and yard staging',
    ],
    considerations: [
      {
        title: 'Active Yard Traffic Separation',
        detail: 'Defining clear exclusion zones away from forklift lanes, loading docks, and pedestrian walkways.',
      },
      {
        title: 'Apron & Floor Slab Limits',
        detail: 'Checking concrete yard thickness, drainage grates, and underground service trenches before setting outriggers.',
      },
      {
        title: 'Turnaround Efficiency',
        detail: 'Grouping multiple heavy material transfers into a single planned crane visit where practical.',
      },
    ],
    faqs: [
      {
        q: 'Can you support recurring material handling needs at our warehouse or yard?',
        a: 'Yes. Tell us about your operational frequency, typical load types, and yard layout to discuss suitable crane support.',
      },
      {
        q: 'What if our warehouse yard has limited maneuvering space?',
        a: 'Share site dimensions and access photos during enquiry so we can review equipment suitability for constrained layouts.',
      },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'moving-industrial-machinery', 'machinery-installation-and-positioning'],
    seoTitle: 'Factory & Warehouse Material Handling | Crane Rental — Kronverk',
    seoDescription:
      'Crane rental and heavy material handling support for industrial facilities, factories, warehouses, and logistics storage yards.',
  },
  {
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortLabel: 'Machinery Installation',
    summary:
      'Lifting and positioning support for machinery installation, equipment placement, and industrial facility setup.',
    heroStatement: 'Deliberate final-inch lowering and orientation of production machinery onto anchor bolts, plinths, and foundations.',
    extendedOverview:
      'Installing new production equipment or commissioning a fresh industrial line requires slow, predictable hook control and clear coordination with mechanical installers. We provide lifting and positioning assistance that aligns heavy machinery cleanly with foundation pads, mounting anchors, and facility layouts.',
    image: IMAGES.machineryMove,
    imageAlt: 'Technicians guiding a suspended heavy industrial machine onto its concrete foundation inside a plant',
    layoutVariant: 'precision-alignment',
    technicalAxisLabel: 'Foundation Seating & Anchor Alignment',
    applications: [
      'Setting new manufacturing lines, presses, turbines, and packaging systems onto foundations',
      'Lowering process tanks, silos, and industrial filtration skids onto concrete plinths',
      'Installing standby power generators, compressors, and cooling towers for new facilities',
      'Assisting OEM commissioning engineers during multi-module machine assembly',
    ],
    considerations: [
      {
        title: 'Anchor Bolt & Plinth Readiness',
        detail: 'Verifying cured foundations, leveling shims, and clear access around mounting zones prior to hoist.',
      },
      {
        title: 'Orientation & Approach Angle',
        detail: 'Confirming exact machine facing direction before pick-up so minimal slewing or turning is required over anchors.',
      },
      {
        title: 'Installer Coordination',
        detail: 'Working in lockstep with OEM technicians and millwrights to hold loads steadily during final seating.',
      },
    ],
    faqs: [
      {
        q: 'Do you coordinate with OEM machinery installation teams?',
        a: 'Yes. We align lifting execution with your equipment supplier, plant engineer, or mechanical installation contractor.',
      },
      {
        q: 'What should be confirmed prior to machinery installation day?',
        a: 'Confirm machine weight, lifting lug specifications, anchor pad readiness, access path clearances, and contact details for the on-site lead.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'relocating-heavy-equipment', 'installing-structural-components'],
    seoTitle: 'Machinery Installation & Positioning | Crane Rental — Kronverk',
    seoDescription:
      'Precision crane lifting and positioning support for industrial machinery installation, equipment placement, and facility commissioning.',
  },
];

export interface IndustryItem {
  number: string;
  slug: string;
  title: string;
  verticalLabel: string;
  caption: string;
  overview: string;
  challenges: string[];
  typicalOperations: string[];
  relatedServiceSlugs: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    number: '01',
    slug: 'construction-and-building-projects',
    title: 'Construction & Building Projects',
    verticalLabel: 'CONSTRUCTION',
    caption: 'Commercial superstructures, steel erection, and heavy building material logistics.',
    overview:
      'General contractors and structural builders rely on scheduled crane rental to keep vertical construction moving smoothly—from hoisting precast concrete components to placing rooftop mechanical plant.',
    challenges: [
      'Tight urban footprints with restricted crane setup zones',
      'Coordinating crane picks alongside multi-trade site schedules',
      'Positioning bulky structural elements across elevated slabs',
    ],
    typicalOperations: [
      'Structural steel beam and truss erection',
      'Precast concrete panel and stair-core installation',
      'Heavy building material hoisting and rooftop HVAC placement',
    ],
    relatedServiceSlugs: ['lifting-heavy-construction-materials', 'installing-structural-components', 'loading-and-unloading-equipment'],
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane lifting structural steel at a commercial building construction site',
    seoTitle: 'Construction & Building Crane Rental | Industries — Kronverk',
    seoDescription: 'Crane rental and heavy lifting support for commercial construction, structural steel erection, and building material handling.',
  },
  {
    number: '02',
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    verticalLabel: 'INFRASTRUCTURE',
    caption: 'Bridges, transport corridors, utility substations, and major civil works.',
    overview:
      'Civil contractors and infrastructure developers require structured lifting coordination for heavy precast girders, drainage culverts, utility switchgear, and public-works structures.',
    challenges: [
      'Fixed highway, rail, or utility possession windows',
      'Variable ground conditions along active civil corridors',
      'Heavy, long-span structural assemblies requiring controlled rigging',
    ],
    typicalOperations: [
      'Bridge girder and viaduct segment placement',
      'Substation transformer and electrical vault lifting',
      'Water treatment, pumping, and civil precast installations',
    ],
    relatedServiceSlugs: ['supporting-infrastructure-projects', 'installing-structural-components', 'lifting-heavy-construction-materials'],
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy cranes positioning a bridge girder on a civil infrastructure development site',
    seoTitle: 'Infrastructure Development Crane Support | Industries — Kronverk',
    seoDescription: 'Heavy lifting and crane rental support for civil engineering, bridges, transport corridors, and utility infrastructure projects.',
  },
  {
    number: '03',
    slug: 'manufacturing-and-industrial-facilities',
    title: 'Manufacturing & Industrial Facilities',
    verticalLabel: 'MANUFACTURING',
    caption: 'Production line moves, heavy press positioning, and plant commissioning.',
    overview:
      'Industrial plants and factories depend on careful crane support when commissioning new production lines, swapping heavy machinery during maintenance windows, or reorganizing plant bays.',
    challenges: [
      'Operating near sensitive production lines and overhead utilities',
      'Strict shutdown timelines requiring punctual mobilization',
      'Asymmetric machinery requiring balanced lifting plans',
    ],
    typicalOperations: [
      'New machine line installation and anchor alignment',
      'Internal press, CNC, and processing equipment relocation',
      'Heavy plant maintenance and component extraction',
    ],
    relatedServiceSlugs: ['moving-industrial-machinery', 'machinery-installation-and-positioning', 'handling-materials-at-factories-and-warehouses'],
    image: IMAGES.machineryMove,
    imageAlt: 'Heavy industrial machinery being positioned inside a concrete manufacturing plant',
    seoTitle: 'Manufacturing & Factory Crane Services | Industries — Kronverk',
    seoDescription: 'Crane rental and lifting support for manufacturing plants, factory machinery movement, and production line installation.',
  },
  {
    number: '04',
    slug: 'warehousing-and-logistics',
    title: 'Warehousing & Logistics',
    verticalLabel: 'LOGISTICS',
    caption: 'Heavy yard transfers, carrier loading, and oversized freight handling.',
    overview:
      'Distribution hubs, industrial yards, and freight facilities use crane rental support whenever cargo dimensions or weights exceed standard warehouse material-handling gear.',
    challenges: [
      'Tight transport arrival windows and dock congestion',
      'Mixed yard traffic requiring defined lifting perimeters',
      'Oversized crated machinery needing careful flatbed transfer',
    ],
    typicalOperations: [
      'Flatbed and low-loader unloading and outbound loading',
      'Heavy steel coil, crate, and industrial stock handling',
      'Yard staging of transformers, skids, and export assemblies',
    ],
    relatedServiceSlugs: ['loading-and-unloading-equipment', 'handling-materials-at-factories-and-warehouses', 'relocating-heavy-equipment'],
    image: IMAGES.warehouseHandling,
    imageAlt: 'Mobile crane unloading heavy industrial equipment at a modern warehouse yard',
    seoTitle: 'Warehousing & Logistics Crane Support | Industries — Kronverk',
    seoDescription: 'Heavy material handling, loading, and unloading crane rental support for warehouses, storage yards, and industrial logistics.',
  },
  {
    number: '05',
    slug: 'heavy-machinery-operations',
    title: 'Heavy Machinery Operations',
    verticalLabel: 'MACHINERY',
    caption: 'OEM plant delivery, site-to-site equipment transfers, and rigging support.',
    overview:
      'Machinery manufacturers, fabricators, and industrial equipment dealers rely on dependable crane support for factory dispatch, customer-site delivery, and complex asset relocation.',
    challenges: [
      'Protecting precision machined surfaces and housings during rigging',
      'Coordinating lifting timing between factory dispatch and receiving site',
      'Confirming dedicated lifting lugs and load-center balance',
    ],
    typicalOperations: [
      'OEM machinery loading at fabrication workshops',
      'Site-to-site heavy equipment extraction and relocation',
      'Final-position seating with commissioning technicians',
    ],
    relatedServiceSlugs: ['relocating-heavy-equipment', 'machinery-installation-and-positioning', 'moving-industrial-machinery'],
    image: IMAGES.craneHookDetail,
    imageAlt: 'Close-up of forged steel crane hook and rigging hardware for heavy machinery operations',
    seoTitle: 'Heavy Machinery Crane Rental & Relocation | Industries — Kronverk',
    seoDescription: 'Specialized crane rental support for machinery manufacturers, OEM equipment delivery, relocation, and precision positioning.',
  },
  {
    number: '06',
    slug: 'engineering-and-epc-projects',
    title: 'Engineering & EPC Projects',
    verticalLabel: 'EPC PROJECTS',
    caption: 'Process modules, structural assemblies, and multi-phase industrial builds.',
    overview:
      'Engineering, procurement, and construction (EPC) teams require clear requirement assessment and responsive crane scheduling across multi-stage industrial and energy facility developments.',
    challenges: [
      'Aligning multiple equipment deliveries with critical-path milestones',
      'Coordinating lifting plans with multidisciplinary engineering supervisors',
      'Adapting to evolving site layouts across project phases',
    ],
    typicalOperations: [
      'Process skid, vessel, and modular assembly lifting',
      'Heavy steel pipe-rack and structural installation',
      'Phased facility equipment positioning and mechanical support',
    ],
    relatedServiceSlugs: ['supporting-infrastructure-projects', 'installing-structural-components', 'machinery-installation-and-positioning'],
    image: IMAGES.equipmentFleetYard,
    imageAlt: 'Mobile cranes lined up in an industrial staging yard ready for EPC engineering deployment',
    seoTitle: 'Engineering & EPC Project Crane Rental | Industries — Kronverk',
    seoDescription: 'Crane rental and heavy lifting coordination for engineering companies and EPC contractors managing industrial builds.',
  },
];

export interface EquipmentConfigSlot {
  id: string;
  category: string;
  applicationSummary: string;
  image: string;
  imageAlt: string;
  equipmentType: string;
  model: string;
  liftingCapacity: string;
  operatingSpecifications: string;
  availability: string;
  applicationSuitability: string;
}

export const DEFAULT_EQUIPMENT_SLOTS: EquipmentConfigSlot[] = [
  {
    id: 'all-terrain-mobile',
    category: 'All-Terrain & Mobile Cranes',
    applicationSummary:
      'Configured for versatile road travel, rapid site setup, and structural or equipment lifts across construction and infrastructure sites.',
    image: IMAGES.equipmentFleetYard,
    imageAlt: 'Mobile cranes positioned in a clean industrial staging yard',
    equipmentType: 'Mobile / All-Terrain Crane (Verify Fleet Category)',
    model: 'Pending Fleet Verification — Click Edit to Assign Model',
    liftingCapacity: 'Confirmed upon verified fleet specification entry',
    operatingSpecifications: 'Boom length, counterweight & outrigger footprint per verified OEM chart',
    availability: 'Confirmed upon project enquiry & scheduling check',
    applicationSuitability: 'Construction material lifting, structural installation, infrastructure support',
  },
  {
    id: 'industrial-compact',
    category: 'Compact & Industrial Site Cranes',
    applicationSummary:
      'Suited to constrained industrial yards, factory aprons, warehouse loading zones, and tight-access machinery movements.',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Compact mobile crane lifting equipment at an industrial warehouse yard',
    equipmentType: 'Industrial / Compact Crane (Verify Fleet Category)',
    model: 'Pending Fleet Verification — Click Edit to Assign Model',
    liftingCapacity: 'Confirmed upon verified fleet specification entry',
    operatingSpecifications: 'Compact chassis clearance & turning radius per verified OEM chart',
    availability: 'Confirmed upon project enquiry & scheduling check',
    applicationSuitability: 'Factory material handling, loading & unloading, confined machinery movement',
  },
  {
    id: 'heavy-rigging-support',
    category: 'Heavy Structural & Civil Lift Units',
    applicationSummary:
      'Evaluated for extended-radius structural steel erection, heavy bridge girders, and complex industrial equipment installation.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy crane configuration supporting civil bridge infrastructure work',
    equipmentType: 'Heavy Lift Crane Configuration (Verify Fleet Category)',
    model: 'Pending Fleet Verification — Click Edit to Assign Model',
    liftingCapacity: 'Confirmed upon verified fleet specification entry',
    operatingSpecifications: 'Radius envelope, luffing/jib options & ground bearing per verified OEM chart',
    availability: 'Confirmed upon project enquiry & scheduling check',
    applicationSuitability: 'Infrastructure projects, heavy equipment relocation, structural components',
  },
];

export interface ProjectShowcaseItem {
  slug: string;
  category: string;
  title: string;
  aspectClass: 'landscape' | 'vertical' | 'square' | 'wide';
  image: string;
  imageAlt: string;
  placeholderNotice: string;
  scopeSummary: string;
  planningFocus: string[];
  relatedServiceSlug: string;
}

export const PROJECT_SHOWCASE: ProjectShowcaseItem[] = [
  {
    slug: 'construction-material-lifting-showcase',
    category: 'Construction Material Lifting',
    title: 'Multi-Level Structural Material Hoist',
    aspectClass: 'landscape',
    image: IMAGES.heroMobileCrane,
    imageAlt: 'Mobile crane hoisting a heavy steel girder onto an active construction frame',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Demonstrates crane setup, boom clearance, and staged lifting coordination for heavy construction materials on an active structural build.',
    planningFocus: [
      'Site access and outrigger pad bearing review',
      'Staged delivery timing from flatbed transport to upper-level placement',
      'Clear ground exclusion and rigging communication protocol',
    ],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    slug: 'machinery-relocation-showcase',
    category: 'Machinery Relocation',
    title: 'Heavy Rigging & Hook Assembly Handling',
    aspectClass: 'vertical',
    image: IMAGES.craneHookDetail,
    imageAlt: 'Close-up of forged steel crane hook and rigging cables prepared for heavy machinery handling',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Highlights dedicated rigging hardware selection and controlled hook engagement required during specialized heavy equipment relocation.',
    planningFocus: [
      'Verification of OEM lifting points and center of gravity',
      'Selection of matched slings, shackles, and spreader beams',
      'Coordinated origin extraction and destination seating',
    ],
    relatedServiceSlug: 'relocating-heavy-equipment',
  },
  {
    slug: 'structural-component-installation-showcase',
    category: 'Structural Component Installation',
    title: 'Primary Steel Girder Erection',
    aspectClass: 'square',
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane holding a primary structural steel beam while steel erectors align connections',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Shows coordinated hoisting and steady positional holding of structural steelwork during multi-story frame assembly.',
    planningFocus: [
      'Pick radius assessment against structural bay sequence',
      'Tagline control and direct operator-to-erector signaling',
      'Wind and environmental check prior to panel or girder lift',
    ],
    relatedServiceSlug: 'installing-structural-components',
  },
  {
    slug: 'infrastructure-support-showcase',
    category: 'Infrastructure Support',
    title: 'Precast Civil Viaduct Girder Placement',
    aspectClass: 'wide',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Cranes positioning a large precast concrete bridge girder onto concrete piers',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Illustrates heavy civil lifting coordination for precast infrastructure elements requiring synchronized site access and corridor scheduling.',
    planningFocus: [
      'Civil corridor ground bearing and crane pad stabilization',
      'Alignment with scheduled transport and possession windows',
      'Multi-discipline coordination with civil engineering supervisors',
    ],
    relatedServiceSlug: 'supporting-infrastructure-projects',
  },
  {
    slug: 'factory-equipment-handling-showcase',
    category: 'Factory Equipment Handling',
    title: 'Logistics Yard Transformer Transfer',
    aspectClass: 'landscape',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Mobile crane transferring an industrial transformer off a flatbed trailer at a warehouse yard',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Demonstrates controlled loading and unloading of high-mass industrial units within an operational warehouse and logistics yard.',
    planningFocus: [
      'Yard traffic segregation around crane outrigger footprint',
      'Carrier arrival synchronization and load tie-down inspection',
      'Prepared concrete pad and dunnage verification prior to set-down',
    ],
    relatedServiceSlug: 'handling-materials-at-factories-and-warehouses',
  },
  {
    slug: 'industrial-machinery-positioning-showcase',
    category: 'Industrial Machinery Positioning',
    title: 'High-Bay Production Plant Installation',
    aspectClass: 'square',
    image: IMAGES.machineryMove,
    imageAlt: 'Rigging technicians guiding a heavy industrial machine into position inside a factory bay',
    placeholderNotice: 'Illustrative Portfolio Slot — Replace with Verified Company Project Record',
    scopeSummary:
      'Illustrates disciplined indoor lifting and final alignment of industrial manufacturing machinery onto prepared plant floors.',
    planningFocus: [
      'Overhead clearance and crane bay geometry verification',
      'Balanced multi-point rigging for asymmetrical machine housings',
      'Final-inch alignment alongside plant mechanical installers',
    ],
    relatedServiceSlug: 'machinery-installation-and-positioning',
  },
];

export const PROJECT_CATEGORIES = [
  'All Categories',
  'Construction Material Lifting',
  'Machinery Relocation',
  'Structural Component Installation',
  'Factory Equipment Handling',
  'Infrastructure Support',
  'Industrial Machinery Positioning',
] as const;

export const VALUE_PROPOSITIONS = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    detail:
      'Every enquiry begins with the physical reality of your lift—what is being moved, where it sits, and how it needs to be positioned.',
  },
  {
    number: '02',
    title: 'Practical Equipment Requirement Assessment',
    detail:
      'We review site access, working radius, ground conditions, and load details to align crane selection with actual operational needs.',
  },
  {
    number: '03',
    title: 'Support Across Industrial Applications',
    detail:
      'From active factory floors and warehouse yards to multi-level builds, our services span commercial and industrial lifting environments.',
  },
  {
    number: '04',
    title: 'Construction and Infrastructure Assistance',
    detail:
      'Structured lifting coordination designed to integrate cleanly with general contractors, steel erectors, and civil engineering schedules.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    detail:
      'Straightforward technical dialogue from initial quote discussion through site arrival, without ambiguity or inflated claims.',
  },
  {
    number: '06',
    title: 'Enquiry and Scheduling Coordination',
    detail:
      'Responsive planning support so transport deliveries, rigging crews, and crane mobilization line up on schedule.',
  },
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Project Discussion',
    subtitle: 'Understand the lifting objective',
    description:
      'Understand the lifting objective, material or machinery involved, location, and project expectations so the scope is clear from the start.',
    checklist: ['Identify material or machinery type', 'Confirm site location & target date', 'Clarify operational sequence'],
  },
  {
    step: '02',
    title: 'Requirement Assessment',
    subtitle: 'Evaluate physical & site parameters',
    description:
      'Review site access, load details, operating conditions, and equipment requirements to determine the right lifting arrangement.',
    checklist: ['Review load weight & dimensions', 'Evaluate crane access & ground surface', 'Check overhead clearances & reach'],
  },
  {
    step: '03',
    title: 'Planning and Coordination',
    subtitle: 'Align schedule & site readiness',
    description:
      'Discuss the lifting arrangement, scheduling, and coordination requirements with your site supervisor, transport carrier, or installation team.',
    checklist: ['Confirm mobilization window', 'Coordinate delivery & crew alignment', 'Finalize agreed lifting scope'],
  },
  {
    step: '04',
    title: 'Lifting Support',
    subtitle: 'Execute confirmed crane arrangement',
    description:
      'Deliver the agreed crane rental and lifting assistance according to the confirmed project arrangement.',
    checklist: ['On-site setup per confirmed plan', 'Disciplined load handling & positioning', 'Completion review with project lead'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What crane rental services do you offer?',
    answer:
      'We offer crane rental and heavy lifting support across eight core operations: lifting heavy construction materials, moving industrial machinery, loading and unloading equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling materials at factories and warehouses, and machinery installation and positioning.',
  },
  {
    question: 'Can I hire a crane to move industrial machinery?',
    answer:
      'Yes. We provide lifting and movement assistance for industrial machinery within factories, manufacturing facilities, and industrial project sites, including internal transfers and equipment relocation.',
  },
  {
    question: 'Do you provide support for construction material lifting?',
    answer:
      'Yes. We support construction contractors and site managers with lifting and positioning heavy building materials such as steel assemblies, precast elements, formwork, and mechanical plant.',
  },
  {
    question: 'Can cranes be used for loading and unloading heavy equipment?',
    answer:
      'Yes. We coordinate crane support for loading and unloading heavy equipment, industrial components, and bulk construction materials to and from flatbed trailers, low-loaders, and yard staging zones.',
  },
  {
    question: 'Do you assist with structural component installation?',
    answer:
      'Yes. We provide controlled lifting and positional holding assistance for structural steel girders, trusses, columns, precast concrete components, and large structural assemblies.',
  },
  {
    question: 'What details should I provide when requesting a quote?',
    answer:
      'Share the type of material or machinery being lifted, approximate load weight and dimensions, project location, site access and ground conditions, required lifting distance or height, and your expected project date. Site photographs or drawings are also helpful.',
  },
  {
    question: 'Can I request crane support for factory and warehouse operations?',
    answer:
      'Yes. We support material handling, heavy equipment transfer, and loading operations at factories, industrial facilities, warehouses, and storage yards.',
  },
  {
    question: 'How can I discuss my project’s lifting requirements?',
    answer:
      'Use our multi-step Project Enquiry planner on this website to submit your service selection, project details, and optional site photos, or contact our team directly by phone or email to start a project discussion.',
  },
];

export interface ResourceArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export const RESOURCES_ARTICLES: ResourceArticle[] = [
  {
    slug: 'preparing-your-site-for-mobile-crane-setup',
    category: 'Site Planning',
    title: 'Preparing a Construction or Industrial Site for Mobile Crane Setup',
    readTime: '5 min read',
    summary:
      'Key ground-bearing, access-width, and overhead clearance checks that prevent delays on lift day.',
    image: IMAGES.heroMobileCrane,
    imageAlt: 'Mobile crane staged on outrigger pads at a construction site',
    sections: [
      {
        heading: '1. Confirm Approach Widths and Turning Clearances',
        body: 'Before a mobile crane reaches the lift pad, it must navigate site gates, internal roads, and corner radii. Documenting narrowest gate openings, steep gradients, and overhead utility lines early avoids last-minute rerouting.',
      },
      {
        heading: '2. Review Ground Bearing and Subsurface Services',
        body: 'Crane outriggers concentrate significant load onto compact footprints. Identify underground drainage runs, utility trenches, basements, or freshly backfilled soil so appropriate load-spreading pads or alternate setup locations can be assessed.',
      },
      {
        heading: '3. Align Material Delivery with the Lift Radius',
        body: 'Positioning delivery trailers as close to the crane working radius as safely practical reduces required boom extension and simplifies pick-and-place sequencing.',
      },
    ],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    slug: 'checklist-for-industrial-machinery-relocation',
    category: 'Machinery Movement',
    title: 'Pre-Lift Checklist for Moving Industrial Machinery Inside Active Plants',
    readTime: '6 min read',
    summary:
      'How plant engineers can document weights, centers of gravity, and rigging points prior to factory equipment moves.',
    image: IMAGES.machineryMove,
    imageAlt: 'Rigging crew guiding industrial machinery inside a manufacturing hall',
    sections: [
      {
        heading: '1. Gather Manufacturer Weight & Rigging Sheets',
        body: 'Always verify actual dry and wet machine weights from OEM documentation rather than estimates. Note whether sub-assemblies, counterweights, or control cabinets will be removed prior to lifting.',
      },
      {
        heading: '2. Map Overhead Obstructions and Door Heights',
        body: 'Inside manufacturing bays, lighting fixtures, fire sprinklers, busbars, and compressed-air headers often dictate maximum hook height. Recording clear heights along the entire travel corridor helps select suitable lifting geometry.',
      },
      {
        heading: '3. Coordinate Mechanical & Electrical Disconnection',
        body: 'Ensure power, pneumatics, coolant lines, and floor anchor bolts are fully cleared and verified before the lifting crew arrives to keep shutdown windows on schedule.',
      },
    ],
    relatedServiceSlug: 'moving-industrial-machinery',
  },
  {
    slug: 'what-details-make-a-crane-rental-enquiry-accurate',
    category: 'Project Coordination',
    title: 'What Information Makes a Crane Rental Enquiry Faster and More Accurate',
    readTime: '4 min read',
    summary:
      'The five core details—load, radius, elevation, access, and timing—that streamline equipment assessment.',
    image: IMAGES.equipmentFleetYard,
    imageAlt: 'Mobile cranes staged in an industrial yard',
    sections: [
      {
        heading: '1. Load Weight and Physical Envelope',
        body: 'Weight alone is only half the picture. Long, tall, or irregular loads influence sling angles, spreader bar selection, and wind sensitivity.',
      },
      {
        heading: '2. Pick Point to Final Placement Distance',
        body: 'Horizontal radius—from where the crane can safely set up to where the load must land—is one of the primary factors in assessing crane suitability.',
      },
      {
        heading: '3. Site Photographs and Rough Sketches',
        body: 'Even a few clear phone photos showing the access road, overhead structures, and landing area dramatically speed up initial requirement discussions.',
      },
    ],
    relatedServiceSlug: 'loading-and-unloading-equipment',
  },
  {
    slug: 'coordinating-structural-steel-erection-lifts',
    category: 'Structural Lifting',
    title: 'Coordinating Structural Steel and Precast Lifting Sequences on Site',
    readTime: '5 min read',
    summary:
      'Practical principles for sequencing picks, laydown staging, and communication between steel erectors and crane operators.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane lifting a heavy steel beam onto a commercial steel frame',
    sections: [
      {
        heading: '1. Stage Components in Erection Order',
        body: 'Unloading steel girders and precast units in reverse installation sequence eliminates double handling and keeps crane hook time focused on productive placement.',
      },
      {
        heading: '2. Define Single-Point Signal Responsibility',
        body: 'Designating a trained signaller with clear radio and visual line-of-sight ensures smooth, predictable movement during elevated bolting and alignment.',
      },
      {
        heading: '3. Plan Around Environmental Conditions',
        body: 'Large flat panels and long-span trusses catch wind quickly at height. Building weather-check contingencies into critical-path lifts protects crew safety and schedule reliability.',
      },
    ],
    relatedServiceSlug: 'installing-structural-components',
  },
];

export interface LabHotspot {
  id: string;
  label: string;
  shortCode: string;
  x: number;
  y: number;
  summary: string;
  considerations: string[];
}

export const ENGINEERING_LAB_HOTSPOTS: LabHotspot[] = [
  {
    id: 'crane-structure',
    label: 'Crane Structure',
    shortCode: '01',
    x: 245,
    y: 350,
    summary:
      'Chassis, slewing ring, counterweight system, and outrigger beams distribute operational forces safely into the ground surface.',
    considerations: [
      'Outrigger footprint & ground-bearing pad distribution',
      'Level setup verification prior to boom extension',
      'Tail-swing clearance around adjacent site obstacles',
    ],
  },
  {
    id: 'boom-movement',
    label: 'Boom Movement',
    shortCode: '02',
    x: 425,
    y: 195,
    summary:
      'Boom elevation angle, telescopic extension, and slewing arc govern working radius and vertical hook clearance over structures.',
    considerations: [
      'Horizontal distance from crane center pin to landing zone',
      'Overhead clearance beneath power lines or plant trusses',
      'Smooth slewing path avoiding occupied site areas',
    ],
  },
  {
    id: 'lifting-hook',
    label: 'Lifting Hook',
    shortCode: '03',
    x: 615,
    y: 235,
    summary:
      'Hook block, wire rope reeving, shackles, and rigging slings form the direct mechanical connection between boom head and load.',
    considerations: [
      'Matched rigging hardware and sling angle balance',
      'Spreader beam use for wide or delicate industrial loads',
      'Verified safety latch engagement prior to tensioning',
    ],
  },
  {
    id: 'load-positioning',
    label: 'Load Positioning',
    shortCode: '04',
    x: 615,
    y: 335,
    summary:
      'Controlled descent, tagline stabilization, and clear signaling guide heavy components accurately onto foundations or structural seats.',
    considerations: [
      'Center-of-gravity verification before full lift-off',
      'Tagline control to prevent rotation during travel',
      'Prepared receiving pad, anchors, or structural brackets',
    ],
  },
  {
    id: 'equipment-requirements',
    label: 'Equipment Requirements',
    shortCode: '05',
    x: 345,
    y: 285,
    summary:
      'Matching crane configuration to actual load weight, working radius, and lift geometry is established during requirement assessment.',
    considerations: [
      'Verified load weight including rigging gear mass',
      'Required pick radius and placement elevation',
      'Site-specific crane configuration confirmed on enquiry',
    ],
  },
  {
    id: 'site-access',
    label: 'Site Access',
    shortCode: '06',
    x: 135,
    y: 405,
    summary:
      'Entry routes, gate widths, ground bearing capacity, and staging space directly determine where and how lifting equipment mobilizes.',
    considerations: [
      'Vehicle approach width, slope, and turning geometry',
      'Exclusion zones separating lifting work from site traffic',
      'Underground utilities, drains, and slab-load limits',
    ],
  },
];
