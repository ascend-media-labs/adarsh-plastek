export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  captionLabel: string;
  headline: string;
  description: string;
}

export interface MachineSpec {
  label: string;
  value: string;
}

export interface MachineryItem {
  id: string;
  category: string;
  name: string;
  shortDescription: string;
  image: string;
  alt: string;
  specs: MachineSpec[];
  notes: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  categoryType: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  alt: string;
  imagePosition?: string;
  applications: string[];
  materialOptionsPlaceholder: string;
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  alt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Factory'
  | 'Machinery'
  | 'Process'
  | 'Quality'
  | 'Products'
  | 'Company';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  wide?: boolean;
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'ADARSH PLASTEK',
  tagline: 'PLASTIC INJECTION MOULDING · SINCE 1999',
  established: '1999',
  shortAbout:
    'Precision plastic injection moulding partner delivering consistent manufacturing quality, reliable production discipline, and tailored polymer component solutions since 1999.',
  contact: {
    addressLine1: '# 07-066/1/A/NR, Plot No. 778/Part, Sy. No. 242,',
    addressLine2: 'Subhashnagar, Quthbullapur (GHMC), Medchal Dist., Hyderabad, Telangana – 500055',
    country: 'India',
    phoneDisplay: '94944 40571 · 96768 92363',
    phoneHref: '+919494440571',
    whatsappNumber: '919494440571',
    email: 'adarshplastek99@gmail.com',
    businessHours: 'Monday – Saturday · 9:00 AM – 9:00 PM',
    mapCoordinatesLabel: 'Pipeline Road, Subhashnagar, Quthbullapur, Hyderabad',
  },
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-facility',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Modern plastic injection moulding facility floor at Adarsh Plastek with aligned production bays',
    captionLabel: 'Modern Injection Moulding Facility',
    headline: 'Precision Manufacturing. Quality That Lasts.',
    description:
      'Delivering reliable plastic injection moulding solutions through advanced machinery, manufacturing expertise and consistent quality since 1999.',
  },
  {
    id: 'slide-tooling',
    image: '/src/assets/images/hero_mould_tooling_1796705662293.jpg',
    alt: 'Precision machined steel injection mould cavity prepared for production runs',
    captionLabel: 'Precision Mould Engineering',
    headline: 'Engineered Tooling. Repeatable Accuracy.',
    description:
      'Dedicated mould handling, controlled cycle parameters, and disciplined process management built around industrial component specifications.',
  },
  {
    id: 'slide-automation',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'Automated plastic injection moulding press extracting newly moulded components',
    captionLabel: 'Consistent Production Operations',
    headline: 'Dependable Production. Built Since 1999.',
    description:
      'Supporting industrial and commercial supply chains with repeatable plastic injection moulding capacity and quality-focused production workflows.',
  },
];

export const ABOUT_TABS = [
  {
    id: 'overview',
    label: 'Company Overview',
    heading: 'Subhashnagar, Quthbullapur · Hyderabad',
    paragraphs: [
      'Adarsh Plastek is a plastic injection moulding unit in Subhashnagar, Quthbullapur, run by its proprietor, Peddi Yadagiri. For over 25 years, we have moulded plastic components for LPG self-closing valves and LPG regulators, supplying manufacturers in Hyderabad and Howrah.',
      'We also take on job work and custom components for the engineering industry.',
    ],
  },
  {
    id: 'journey',
    label: 'Our Journey',
    heading: 'Steady Industrial Growth Grounded in Execution',
    paragraphs: [
      'Founded in 1999, ADARSH PLASTEK began with a clear commitment to dependable plastic component production. Year after year, the company has strengthened its shop-floor processes, expanded equipment capabilities, and refined material handling standards.',
      'Rather than chasing short-term trends, our journey has been shaped by long-term manufacturing relationships, continuous operational learning, and steady investment in production reliability.',
    ],
  },
  {
    id: 'mission',
    label: 'Our Mission',
    heading: 'Consistent Quality Across Every Production Cycle',
    paragraphs: [
      'Our mission is to manufacture plastic injection moulded components that meet customer functional requirements, dimensional expectations, and delivery schedules with complete transparency.',
      'We achieve this by maintaining disciplined machine calibration, clean production environments, and close collaboration from sample evaluation through ongoing batch supply.',
    ],
  },
  {
    id: 'vision',
    label: 'Our Vision',
    heading: 'A Trusted Long-Term Manufacturing Partner',
    paragraphs: [
      'Our vision is to be recognized by industrial and commercial buyers as a dependable, engineering-minded injection moulding partner known for integrity, process consistency, and workmanship.',
      'As manufacturing requirements evolve, we remain committed to responsible growth, modern equipment readiness, and enduring client trust.',
    ],
  },
  {
    id: 'excellence',
    label: 'Manufacturing Excellence',
    heading: 'Process Control & Shop-Floor Discipline',
    paragraphs: [
      'Manufacturing excellence at ADARSH PLASTEK starts before the first shot is moulded: verifying resin conditioning, mould alignment, cycle temperature stability, and repeatable clamping control.',
      'Every production run is backed by visual and dimensional checks aligned with customer drawings so delivered batches remain uniform from first part to final carton.',
    ],
  },
] as const;

export const MACHINERY_LIST: MachineryItem[] = [
  {
    id: 'machine-injection-press',
    category: 'Plastic Injection Moulding Machines',
    name: 'Horizontal Injection Moulding Presses',
    shortDescription:
      'Core production moulding units configured for stable clamping force, repeatable shot metering, and continuous multi-shift industrial runs.',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'Horizontal plastic injection moulding machine in clean production bay',
    specs: [
      { label: 'Machine Make / Model', value: '[Editable Placeholder — Add Brand & Model]' },
      { label: 'Clamping Tonnage Range', value: '[Editable Placeholder — e.g. Min–Max Tonnage]' },
      { label: 'Shot Weight / Volume', value: '[Editable Placeholder — Add Capacity]' },
      { label: 'Tie-Bar Spacing', value: '[Editable Placeholder — Add Dimensions]' },
    ],
    notes:
      'Specifications are structured as editable placeholders ready to be populated with exact verified shop-floor machine capacities.',
  },
  {
    id: 'machine-precision-moulding',
    category: 'Precision Moulding Equipment',
    name: 'Precision Mould & Clamping Systems',
    shortDescription:
      'High-rigidity platens and precision mould alignment setups supporting multi-cavity tooling and tight-tolerance engineering components.',
    image: '/src/assets/images/hero_mould_tooling_1796705662293.jpg',
    alt: 'Precision steel injection mould cavity and alignment hardware',
    specs: [
      { label: 'Controller Architecture', value: '[Editable Placeholder — PLC / Microprocessor]' },
      { label: 'Mould Height Range', value: '[Editable Placeholder — Min–Max mm]' },
      { label: 'Injection Pressure', value: '[Editable Placeholder — Bar / MPa]' },
      { label: 'Heating Zones', value: '[Editable Placeholder — Zone Count]' },
    ],
    notes:
      'Supports customer-supplied or project-developed steel moulds with structured preventive maintenance.',
  },
  {
    id: 'machine-production-line',
    category: 'Production Machinery',
    name: 'Automated Part Handling & Production Cells',
    shortDescription:
      'Integrated part extraction and conveyor staging designed to protect surface finish and maintain uniform cycle times.',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'Automated extraction arm and conveyor production line inside injection moulding press',
    specs: [
      { label: 'Handling Setup', value: '[Editable Placeholder — Sprue Picker / Robotic Arm]' },
      { label: 'Conveyor Integration', value: '[Editable Placeholder — Line Configuration]' },
      { label: 'Cycle Monitoring', value: '[Editable Placeholder — Cycle Time Logging]' },
      { label: 'Shift Configuration', value: '[Editable Placeholder — Operating Schedule]' },
    ],
    notes:
      'Reduces manual part contact during ejection and helps stabilize part-to-part cooling consistency.',
  },
  {
    id: 'machine-quality-inspection',
    category: 'Quality Inspection Equipment',
    name: 'Dimensional & Visual Inspection Station',
    shortDescription:
      'Dedicated metrology instruments and inspection benches for verifying critical component dimensions, fitment, and surface quality.',
    image: '/src/assets/images/quality_inspection_lab_1796705663937.jpg',
    alt: 'Quality technician measuring precision moulded component with digital caliper',
    specs: [
      { label: 'Measurement Tools', value: '[Editable Placeholder — Calipers / Micrometers / Gauges]' },
      { label: 'Sampling Plan', value: '[Editable Placeholder — First-Off & In-Process Checks]' },
      { label: 'Documentation', value: '[Editable Placeholder — Inspection Sheet Format]' },
      { label: 'Calibration Schedule', value: '[Editable Placeholder — Calibration Interval]' },
    ],
    notes:
      'Supports batch traceability records and customer-specified inspection checkpoints.',
  },
  {
    id: 'machine-auxiliary-equipment',
    category: 'Auxiliary Manufacturing Equipment',
    name: 'Material Drying, Chilling & Temperature Control',
    shortDescription:
      'Essential auxiliary systems for resin pre-drying, hopper feeding, mould temperature regulation, and closed-loop process cooling.',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Manufacturing floor with overhead cooling lines and material hoppers',
    specs: [
      { label: 'Hopper Dryers', value: '[Editable Placeholder — Capacity / Type]' },
      { label: 'Chiller Capacity', value: '[Editable Placeholder — TR / Flow Rate]' },
      { label: 'Mould Temp Controllers', value: '[Editable Placeholder — Temp Range]' },
      { label: 'Material Handling', value: '[Editable Placeholder — Auto-Loader / Vacuum]' },
    ],
    notes:
      'Proper moisture removal and thermal stability help prevent splay, warpage, and dimensional drift.',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'prod-lpg-valve',
    title: 'LPG self-closing valve components',
    categoryType: 'Valve components',
    shortDescription:
      'Precision plastic parts for LPG cylinder self-closing valves.',
    fullDescription:
      'Precision injection moulded POM and Nylon components for LPG self-closing cylinder valves, produced with tight dimensional control and consistent batch quality.',
    image: '/src/assets/images/product_lpg_valve_parts_1796707096632.jpg',
    alt: 'Precision injection moulded POM and Nylon parts for LPG self-closing cylinder valves',
    imagePosition: 'object-center',
    applications: ['Self-Closing Valves', 'Valve Stems & Guides', 'Sealing Retainers', 'Cylinder Valve Assemblies'],
    materialOptionsPlaceholder: 'POM, Nylon, Engineering Thermoplastics',
  },
  {
    id: 'prod-lpg-regulator',
    title: 'LPG regulator components',
    categoryType: 'Regulator parts',
    shortDescription:
      'Moulded parts for domestic LPG regulators.',
    fullDescription:
      'Injection moulded control knobs, diaphragm caps, and guide rings for domestic LPG regulators, engineered for repeatable fit and dependable field durability.',
    image: '/src/assets/images/product_lpg_regulator_parts_1796707097894.jpg',
    alt: 'Injection moulded control knobs, diaphragm caps, and guide rings for domestic LPG regulators',
    imagePosition: 'object-center',
    applications: ['Control Knobs', 'Diaphragm Caps', 'Guide Rings', 'Domestic Regulator Assemblies'],
    materialOptionsPlaceholder: 'POM, Nylon, ABS, PP',
  },
  {
    id: 'prod-custom-moulding',
    title: 'Custom moulding & job work',
    categoryType: 'Custom parts',
    shortDescription:
      'Components made to your drawing or sample. MOQ 3,000 pieces.',
    fullDescription:
      'Bespoke plastic injection moulded components manufactured around client-supplied CAD drawings, sample parts, or existing production moulds with a minimum order quantity of 3,000 pieces.',
    image: '/src/assets/images/product_custom_job_work_1796707098386.jpg',
    alt: 'Custom injection moulded enclosures and metal insert-moulded plastic parts beside technical drawings',
    imagePosition: 'object-center',
    applications: ['Contract Job Work', 'Client-Supplied Moulds', 'Engineering Components', 'OEM Sub-Assemblies'],
    materialOptionsPlaceholder: 'POM, Nylon, ABS, PP, HDPE',
  },
  {
    id: 'prod-insert-moulded',
    title: 'Insert-moulded components',
    categoryType: 'Insert-moulded parts',
    shortDescription:
      'Plastic parts moulded around metal inserts (bushes, studs, threaded inserts) in a single cycle on our vertical machine.',
    fullDescription:
      'Plastic parts moulded around metal inserts (bushes, studs, threaded inserts) in a single cycle on our 50 T vertical injection moulding machine. Suitable for valve parts, fittings, and engineering assemblies.',
    image: '/src/assets/images/product_precision_connectors_1796707097240.jpg',
    alt: 'Insert-moulded plastic components with metal bushes, studs, and threaded inserts',
    imagePosition: 'object-center',
    applications: ['Valve parts', 'Fittings', 'Engineering assemblies'],
    materialOptionsPlaceholder: 'POM, Nylon, ABS, PP, HDPE',
  },
];

export const CAPABILITIES_LIST: CapabilityItem[] = [
  {
    id: 'cap-injection-moulding',
    number: '01',
    title: 'Plastic Injection Moulding',
    summary:
      'Core thermoplastic injection moulding operations supporting single-cavity and multi-cavity tooling with repeatable clamping and shot control.',
    highlights: [
      'Controlled barrel temperature profiles and holding pressure',
      'Consistent cycle repeatability across production shifts',
      'Adaptable setups for customer-owned or project moulds',
    ],
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'Injection moulding machine bay',
  },
  {
    id: 'cap-precision-manufacturing',
    number: '02',
    title: 'Precision Component Manufacturing',
    summary:
      'Disciplined shop-floor execution focused on dimensional stability, clean parting lines, and dependable mating fit across functional parts.',
    highlights: [
      'Structured first-off sample verification before batch release',
      'Focused attention to flash control and surface finish',
      'Clean part handling to protect critical geometry',
    ],
    image: '/src/assets/images/products_engineering_parts_1796705669958.jpg',
    alt: 'Precision moulded plastic components',
  },
  {
    id: 'cap-custom-solutions',
    number: '03',
    title: 'Custom Moulding Solutions',
    summary:
      'Flexible manufacturing engagement accommodating varied batch sizes, material grades, color masterbatches, and packaging formats.',
    highlights: [
      'Production aligned with buyer drawings and sample approvals',
      'Resin conditioning and dry-storage discipline',
      'Scalable batch planning for ongoing supply schedules',
    ],
    image: '/src/assets/images/hero_mould_tooling_1796705662293.jpg',
    alt: 'Custom steel mould cavity',
  },
  {
    id: 'cap-process-optimization',
    number: '04',
    title: 'Moulding Process Optimization',
    summary:
      'Systematic tuning of injection speed, cooling duration, and clamping parameters to reduce defects and stabilize cycle efficiency.',
    highlights: [
      'Monitoring melt stability, fill balance, and cooling uniformity',
      'Troubleshooting sink marks, short shots, and warpage',
      'Documented parameter sheets for repeat runs',
    ],
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'Automated moulding cell in operation',
  },
  {
    id: 'cap-quality-inspection',
    number: '05',
    title: 'Quality Inspection',
    summary:
      'In-process and final inspection checkpoints checking visual finish, weight consistency, and critical dimensional tolerances.',
    highlights: [
      'Calibrated vernier, micrometer, and go/no-go gauge verification',
      'Lot-level visual screening prior to dispatch',
      'Transparent reporting aligned with client standards',
    ],
    image: '/src/assets/images/quality_inspection_lab_1796705663937.jpg',
    alt: 'Quality inspection metrology bench',
  },
  {
    id: 'cap-production-management',
    number: '06',
    title: 'Production Management',
    summary:
      'Organized scheduling, raw material tracking, and preventive machine maintenance designed for reliable on-time dispatches.',
    highlights: [
      'Clear production planning from order confirmation to dispatch',
      'Preventive maintenance minimizing unplanned downtime',
      'Direct communication on lead times and batch status',
    ],
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Organized injection moulding plant floor',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Factory',
  'Machinery',
  'Process',
  'Quality',
  'Products',
  'Company',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Works front & name board',
    category: 'Factory',
    caption: 'Adarsh Plastek 2,700 sq ft works in Subhashnagar, Quthbullapur.',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Adarsh Plastek works front and manufacturing floor',
    wide: true,
  },
  {
    id: 'gal-2',
    title: 'Shop floor',
    category: 'Machinery',
    caption: 'Organized injection moulding production bays running two shifts a day.',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'Injection moulding shop floor at Adarsh Plastek',
  },
  {
    id: 'gal-3',
    title: '120 T machine',
    category: 'Machinery',
    caption: '120 T horizontal injection moulding press for larger, high-volume parts.',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: '120 T horizontal injection moulding machine',
  },
  {
    id: 'gal-4',
    title: 'Parts ejecting',
    category: 'Process',
    caption: 'Moulded plastic parts ejecting cleanly after controlled cooling.',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'Parts ejecting from injection mould',
  },
  {
    id: 'gal-5',
    title: 'Moulds',
    category: 'Machinery',
    caption: 'Precision steel injection moulds maintained for repeatable accuracy.',
    image: '/src/assets/images/hero_mould_tooling_1796705662293.jpg',
    alt: 'Precision steel injection moulds',
  },
  {
    id: 'gal-6',
    title: 'Inspection',
    category: 'Quality',
    caption: 'Dimensional checks using calibrated gauges and digital vernier.',
    image: '/src/assets/images/quality_inspection_lab_1796705663937.jpg',
    alt: 'Dimensional inspection with gauges and digital vernier',
    wide: true,
  },
  {
    id: 'gal-7',
    title: 'Valve components',
    category: 'Products',
    caption: 'Precision POM and Nylon plastic parts for LPG self-closing cylinder valves.',
    image: '/src/assets/images/product_lpg_valve_parts_1796707096632.jpg',
    alt: 'LPG self-closing valve plastic components',
    wide: true,
  },
  {
    id: 'gal-8',
    title: 'Insert placed in vertical machine',
    category: 'Process',
    caption: 'Metal bushes, studs, and threaded inserts placed in the 50 T vertical press.',
    image: '/src/assets/images/product_custom_job_work_1796707098386.jpg',
    alt: 'Insert moulding setup in 50 T vertical machine',
  },
  {
    id: 'gal-9',
    title: 'Packed dispatch',
    category: 'Process',
    caption: 'Batch-checked, counted, and packed components ready for dispatch.',
    image: '/src/assets/images/products_engineering_parts_1796705669958.jpg',
    alt: 'Packed moulded plastic components ready for dispatch',
  },
  {
    id: 'gal-10',
    title: 'Regulator parts',
    category: 'Products',
    caption: 'Moulded knobs, diaphragm caps, and guide rings for domestic LPG regulators.',
    image: '/src/assets/images/product_lpg_regulator_parts_1796707097894.jpg',
    alt: 'Domestic LPG regulator moulded plastic components',
    wide: true,
  },
  {
    id: 'gal-11',
    title: 'Team at work',
    category: 'Company',
    caption: 'Skilled shop-floor operators and quality checks across two daily shifts.',
    image: '/src/assets/images/product_precision_connectors_1796707097240.jpg',
    alt: 'Precision moulded engineering components and team operations',
    wide: true,
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    id: 'pillar-1',
    number: '01',
    title: 'Manufacturing Experience Since 1999',
    description:
      'Over two decades of continuous plastic injection moulding operations, building practical know-how across materials, moulds, and production cycles.',
  },
  {
    id: 'pillar-2',
    number: '02',
    title: 'Quality-Focused Production',
    description:
      'Disciplined in-process checks and lot inspections integrated directly into daily shop-floor workflows rather than treated as an afterthought.',
  },
  {
    id: 'pillar-3',
    number: '03',
    title: 'Precision Engineering',
    description:
      'Attention to mould alignment, thermal consistency, and dimensional accuracy so components perform reliably in downstream assembly.',
  },
  {
    id: 'pillar-4',
    number: '04',
    title: 'Manufacturing Expertise',
    description:
      'Hands-on command of machine setup, polymer conditioning, and cycle optimization across varied component geometries.',
  },
  {
    id: 'pillar-5',
    number: '05',
    title: 'Customer-Focused Solutions',
    description:
      'Direct communication, clear scheduling, and flexible production support aligned around your component specifications and delivery timelines.',
  },
  {
    id: 'pillar-6',
    number: '06',
    title: 'Consistent Production Standards',
    description:
      'Documented setup parameters and preventive equipment care ensuring repeatable output from initial approval through ongoing supply.',
  },
];
