import type {
  AnatomyLayer,
  CrewMember,
  CredentialRecord,
  DemoAchievement,
  EstimateIntent,
  FaqItem,
  HailComparisonRow,
  InspectionStandard,
  MaterialSystem,
  PricingFactor,
  ProcessPhase,
  ProjectItem,
  ReportEvidencePhoto,
  ServiceItem,
  ServiceRegion,
  ServiceSlug,
  SiteProtectionRule,
  StormClaimStage,
} from '@/types/roofing';

export const SITE_INFO = {
  name: 'Summit Roofing Co.',
  shortBrand: 'SUMMIT',
  shortSub: 'ROOFING CO.',
  founderName: 'Mark Callahan',
  demoLicense: 'CO-DEN-408291 (Demo)',
  yearsInBusiness: 18,
  demoRating: '4.9',
  demoReviewCount: 184,
  dispatchWindow: '24-48 hours',
  phoneDisplay: '(720) 555-0148',
  phoneHref: 'tel:+17205550148',
  placeholderEmail: 'estimates@summitroofing.example',
  location: 'Denver, Colorado, Front Range',
  streetNote: '1840 W. Evans Ave., Suite B · Denver Demo Dispatch',
  coordinates: '39.7392 N / 104.9903 W, Denver CO',
  demoNoticeFooter:
    'Demonstration showcase. Company records, credentials, sample reviews, and project figures represent illustrative industry benchmarks rather than independently verified business claims.',
  demoNoticeProof:
    'Demonstration contractor records shown below for architectural preview. Credentials, carrier details, ratings, and team metrics illustrate typical Front Range operations and are not independently verified business claims.',
  heroImage: '/images/hero-denver-roof.jpg',
  ogImage: '/images/hero-denver-roof.jpg',
};

export const INDEX_NAV_ITEMS = [
  { id: 'craft', code: '01', label: 'About & Proof', pageHref: '/about' },
  { id: 'proof', code: '02', label: 'Credentials & Crew', pageHref: '/about#proof' },
  { id: 'anatomy', code: '03', label: 'Anatomy of a roof', pageHref: '/process#anatomy' },
  { id: 'services', code: '04', label: 'Services', pageHref: '/services' },
  { id: 'storm', code: '04B', label: 'Storm claims', pageHref: '/storm-claims' },
  { id: 'work', code: '05', label: 'Work', pageHref: '/projects' },
  { id: 'process', code: '06', label: 'Process & inspection', pageHref: '/process' },
  { id: 'materials', code: '07', label: 'Materials & pricing', pageHref: '/materials' },
  { id: 'areas', code: '09', label: 'Service areas', pageHref: '/service-areas' },
  { id: 'faq', code: '10', label: 'Questions', pageHref: '/faqs' },
  { id: 'contact', code: '11', label: 'Contact', pageHref: '/contact' },
];

export const SECTION_CODES: Record<string, [string, string]> = {
  top: ['00', 'Ridge'],
  craft: ['01', 'Company'],
  proof: ['02', 'Proof'],
  anatomy: ['03', 'Anatomy'],
  services: ['04', 'Services'],
  work: ['05', 'Work'],
  process: ['06', 'Process'],
  materials: ['07', 'Materials'],
  pricing: ['08', 'Pricing'],
  areas: ['09', 'Areas'],
  faq: ['10', 'Questions'],
  cta: ['11', 'Estimate'],
  contact: ['12', 'Contact'],
};

export const SERVICES: Record<ServiceSlug, ServiceItem> = {
  residential: {
    key: 'residential',
    code: 'S.01',
    title: 'Residential Roofing',
    shortDesc:
      'Complete systems for homes, townhomes, and estates: shingle, metal, slate, tile.',
    desc: 'Complete roofing systems for single-family homes, townhomes, and estates. We specify the full assembly so the warranty covers the system, not just the shingles.',
    includes: [
      'Full tear-off and deck condition review',
      'Premium underlayment and ice/water shielding',
      'Flashing, ventilation and ridge details',
      'Manufacturer warranty terms in writing',
    ],
    timeline: 'Most homes: a few working days on site',
    materials: 'Architectural shingles, standing seam, slate, tile',
    filter: 'residential',
    img: '/images/birchwood-restored-roof.jpg',
    width: 1376,
    height: 768,
    alt: 'Restored suburban residence with dimensional Class 4 charcoal architectural asphalt shingle roof',
    plateClass: 'plate-1',
  },
  commercial: {
    key: 'commercial',
    code: 'S.02',
    title: 'Commercial Roofing',
    shortDesc: 'TPO, EPDM, and modified bitumen, phased around your operations.',
    desc: 'TPO, EPDM, and modified-bitumen systems for offices, retail, industrial, and multi-tenant facilities. Installation is phased around your operations.',
    includes: [
      'Low-slope design and drainage review',
      'Phased, tenant-safe installation',
      'Photo-documented progress reports',
      'Maintenance and inspection planning',
    ],
    timeline: 'Weeks, phased by scope',
    materials: 'TPO, EPDM, modified bitumen',
    filter: 'commercial',
    img: '/images/roof-epdm-commercial.jpg',
    width: 1280,
    height: 1065,
    alt: 'Finished low-slope commercial membrane roof with metal parapet coping and drainage detail',
    plateClass: 'plate-2',
  },
  replacement: {
    key: 'replacement',
    code: 'S.03',
    title: 'Roof Replacement',
    shortDesc:
      'Full tear-off, deck review, and a complete rebuild to current code.',
    desc: 'When repairs stop making sense, we replace the entire system. Full tear-off, decking review, a rebuild to current code, and responsible disposal.',
    includes: [
      'End-of-life assessment with photo evidence',
      'Complete tear-off and deck replacement as needed',
      'Full system rebuild to current code',
      'Debris removal, recycling and magnet sweep',
    ],
    timeline: 'Most homes: a few working days on site',
    materials: 'All Summit systems, terms per proposal',
    filter: 'residential',
    img: '/images/roof-replacement-crew.jpg',
    width: 1280,
    height: 782,
    alt: 'Colorado roofing crew installing synthetic underlayment and new laminated shingles during a full replacement',
    plateClass: 'plate-3',
  },
  repair: {
    key: 'repair',
    code: 'S.04',
    title: 'Roof Repair',
    shortDesc: 'Leaks traced to the source. Honest repair-vs-replace guidance.',
    desc: 'Leaks traced to their true source. Flashing, valleys, penetrations, and storm punctures repaired with matched materials, plus honest repair-vs-replace guidance.',
    includes: [
      'Leak tracing and moisture mapping',
      'Flashing, valley and penetration repairs',
      'Emergency tarping and temporary protection',
      'Written repair-vs-replace recommendation',
    ],
    timeline: 'Most repairs: same or next day',
    materials: 'Matched to your existing system',
    filter: 'all',
    img: '/images/roof-craftsman-shingles.jpg',
    width: 1280,
    height: 960,
    alt: 'Roofing craftsmen repairing copper valley flashing and steep-slope shingle courses around a masonry chimney',
    plateClass: 'plate-4',
  },
  inspections: {
    key: 'inspections',
    code: 'S.05',
    title: 'Roof Inspections',
    shortDesc:
      'Multi-point assessment with drone imagery and a written photo report.',
    desc: 'A multi-point assessment combining drone imagery, physical inspection, and attic moisture scanning. You receive a written, photo-documented report.',
    includes: [
      'Multi-point physical and drone inspection',
      'Attic ventilation and moisture scan',
      'Written report with photo evidence',
      'Insurance-ready documentation',
    ],
    timeline: 'Report typically within 48 hours',
    materials: 'All roof types inspected',
    filter: 'all',
    img: '/images/roof-metal-aerial.jpg',
    width: 1280,
    height: 960,
    alt: 'High-angle aerial drone inspection view capturing pitched standing-seam roof planes, ridges, and eaves',
    plateClass: 'plate-5',
  },
  storm: {
    key: 'storm',
    code: 'S.06',
    title: 'Storm Damage Restoration',
    shortDesc:
      'Emergency protection, hail documentation to adjuster standards, and a fully managed rebuild. One team from tarp to final sign-off.',
    desc: 'A storm-response unit on call around the clock. We secure your property, document hail and wind damage to adjuster standards, support your claim, and manage the rebuild.',
    includes: [
      '24/7 emergency response and tarping',
      'Hail-hit mapping and wind assessment',
      'Adjuster-ready claim documentation',
      'Managed rebuild and final sign-off',
    ],
    timeline: 'Emergency response: rapid dispatch',
    materials: 'Rebuild matched or upgraded by choice',
    filter: 'restoration',
    img: '/images/roof-repair-crew.jpg',
    width: 1280,
    height: 850,
    alt: 'Storm restoration crew stripping storm-damaged decking and installing fresh synthetic underlayment across a gable roof',
    plateClass: 'plate-storm',
  },
};

export const SERVICE_LIST = Object.values(SERVICES);

export const PROJECTS: ProjectItem[] = [
  {
    key: 'meridian',
    code: 'PRJ-01',
    title: 'Meridian Ridge Residence',
    cat: 'Residential',
    catKey: 'residential',
    loc: 'Evergreen, CO',
    regionKey: 'foothills',
    materialLabel: 'Standing seam',
    service: 'residential',
    img: '/images/roof-standing-seam.jpg',
    alt: 'Meridian Ridge Residence in Evergreen featuring dark charcoal 24-gauge standing seam metal roof and installed eave snow retention rails',
    beforeImg: '/images/roof-metal-aerial.jpg',
    beforeAlt: 'Aerial geometry audit of Meridian Ridge roof planes prior to concealed-clip seam upgrade',
    beforeCaption: 'Pre-scope aerial pitch & snow-drift load survey',
    afterCaption: '24-ga matte charcoal standing seam + eave snow retention',
    scope: 'Full replacement plus snow retention',
    materials: 'Standing seam metal, 24-gauge',
    timeline: '6 weeks',
    cost: '$34,800 - $42,500 (Demo)',
    docs: [
      'Walkthrough notes',
      'Photo inspection report',
      'Written fixed scope',
      'Daily photo log',
      'Warranty packet',
    ],
    story:
      'A foothills ridge home exposed to chinook gusts and heavy winter snow shedding. Concealed clips, integrated snow retention above every entry, and extended ice-and-water protection in shaded valleys.',
  },
  {
    key: 'halston',
    code: 'PRJ-02',
    title: 'Halston Commerce Center',
    cat: 'Commercial',
    catKey: 'commercial',
    loc: 'Fort Collins, CO',
    regionKey: 'north',
    materialLabel: 'TPO / EPDM',
    service: 'commercial',
    img: '/images/roof-epdm-commercial.jpg',
    alt: 'Halston Commerce Center low-slope commercial membrane roof in Fort Collins with formed metal parapet coping',
    beforeImg: '/images/roof-replacement-crew.jpg',
    beforeAlt: 'Phased tear-off and tapered insulation layout on active multi-tenant wing',
    beforeCaption: 'Phase 1 tear-off & tapered drainage remediation',
    afterCaption: 'Completed low-slope membrane & parapet flashing detail',
    scope: 'Tear-off plus tapered insulation',
    materials: '60-mil single-ply membrane, fully adhered',
    timeline: '9 weeks',
    cost: '$68,000 - $84,000 (Demo)',
    docs: [
      'Photo inspection report',
      'Written fixed scope',
      'Daily photo log',
      'Warranty packet',
    ],
    story:
      'A three-building Northern Colorado commerce campus with active tenants and chronic ponding. Drainage re-engineered with tapered insulation, then single-ply membrane installed in phased zones.',
  },
  {
    key: 'cedar',
    code: 'PRJ-03',
    title: 'Cedar Hollow Craftsman',
    cat: 'Residential',
    catKey: 'residential',
    loc: 'Wash Park · Denver, CO',
    regionKey: 'metro',
    materialLabel: 'Designer shingles',
    service: 'residential',
    img: '/images/roof-craftsman-shingles.jpg',
    alt: 'Wash Park Denver craftsman steep-slope roof installation with hand-formed copper valley flashing around masonry chimney',
    beforeImg: '/images/roof-replacement-crew.jpg',
    beforeAlt: 'Strip-down of aging shingles and soffit-to-ridge ventilation channel prep',
    beforeCaption: 'Deck inspection & soffit-to-ridge intake balancing',
    afterCaption: 'Hand-flashed copper valleys & designer shingle courses',
    scope: 'Replacement plus ventilation upgrade',
    materials: 'Designer architectural shingles',
    timeline: '5 days',
    cost: '$24,200 - $29,600 (Demo)',
    docs: [
      'Walkthrough notes',
      'Photo inspection report',
      'Written fixed scope',
      'Daily photo log',
      'Warranty packet',
    ],
    story:
      'A 1920s Wash Park brick craftsman beneath mature cottonwoods and spruces. Ventilation rebuilt from soffit to ridge, Class 4 designer shingles installed, and every masonry chimney penetration hand-flashed.',
  },
  {
    key: 'wexley',
    code: 'PRJ-04',
    title: 'The Wexley Estate',
    cat: 'Residential',
    catKey: 'residential',
    loc: 'Golden, CO',
    regionKey: 'foothills',
    materialLabel: 'Natural slate',
    service: 'residential',
    img: '/images/roof-heritage-slate.jpg',
    alt: 'The Wexley Estate historic brick residence in Golden with weathered natural slate roof and restored brick chimneys',
    beforeImg: '/images/roof-craftsman-shingles.jpg',
    beforeAlt: 'Close-in scaffolding & chimney flashing reconstruction on steep heritage pitch',
    beforeCaption: '20-oz copper counter-flashing & masonry cricket prep',
    afterCaption: 'Hand-set natural slate & copper ridge trim',
    scope: 'Heritage restoration plus copper details',
    materials: 'Natural slate, hand-set',
    timeline: '8 weeks',
    cost: '$72,000 - $89,500 (Demo)',
    docs: [
      'Photo inspection report',
      'Written fixed scope',
      'Daily photo log',
      'Warranty packet',
    ],
    story:
      'A landmark 1911 Golden foothills estate. Natural slate hand-set over an inspected deck structure with every valley, cricket, and chimney skirt renewed in 20-oz formed copper.',
  },
  {
    key: 'northgate',
    code: 'PRJ-05',
    title: 'Northgate Modern',
    cat: 'Residential',
    catKey: 'residential',
    loc: 'Boulder, CO',
    regionKey: 'boulder',
    materialLabel: 'Metal + flat',
    service: 'residential',
    img: '/images/roof-metal-aerial.jpg',
    alt: 'Northgate Modern Boulder residence aerial view showing dual standing seam metal pitches integrated with low-slope flat roof wing',
    beforeImg: '/images/hero-denver-roof.jpg',
    beforeAlt: 'Concealed cricket transition detailing along upper gable wall',
    beforeCaption: 'High-wind uplift clip layout & gable-to-flat cricket prep',
    afterCaption: 'Integrated standing seam volumes & dead-flat gallery deck',
    scope: 'New construction installation',
    materials: 'Standing seam plus TPO flat sections',
    timeline: '3 weeks',
    cost: '$41,500 - $49,000 (Demo)',
    docs: ['Written fixed scope', 'Daily photo log', 'Warranty packet'],
    story:
      'A Boulder foothills custom build engineered for chinook wind corridors where two systems read as one: standing seam on pitched volumes, adhered TPO over the gallery wing, meeting at a concealed cricket line.',
  },
  {
    key: 'birchwood',
    code: 'PRJ-06',
    title: 'Birchwood Lane Residence',
    cat: 'Restoration',
    catKey: 'restoration',
    loc: 'Highlands Ranch, CO',
    regionKey: 'metro',
    materialLabel: 'Storm rebuild',
    service: 'storm',
    img: '/images/birchwood-restored-roof.jpg',
    alt: 'Birchwood Lane Residence in Highlands Ranch surrounded by birch trees with new Class 4 charcoal architectural shingle roof',
    beforeImg: '/images/roof-storm-tarp.jpg',
    beforeAlt: 'Emergency storm protection and hail damage tear-off staging on residence roof',
    beforeCaption: 'Day-0 emergency dry-in & adjuster hail-hit mapping',
    afterCaption: 'Day-11 Class 4 impact-resistant shingle rebuild',
    scope: 'Emergency tarp plus full storm rebuild',
    materials: 'Class 4 impact-resistant shingles',
    timeline: '11 days, tarp to sign-off',
    cost: '$21,800 - $26,400 (Demo)',
    docs: [
      'Photo inspection report',
      'Claim documentation',
      'Written fixed scope',
      'Daily photo log',
      'Warranty packet',
    ],
    story:
      'A June Front Range hailstorm left active leaks. Tarped within hours, adjuster-ready hail mapping next morning, and full UL 2218 Class 4 impact-resistant rebuild completed in eleven days.',
  },
];

export const ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    key: 'surface',
    code: 'L-01',
    name: 'Roofing surface',
    spec: 'The visible layer: shingle, standing seam, slate, or tile. It sheds bulk water and takes the weather. It is not, by itself, the waterproofing.',
    why: 'We specify the surface for your exposure and architecture, then build the layers that protect it.',
    link: 'residential',
  },
  {
    key: 'under',
    code: 'L-02',
    name: 'Underlayment',
    spec: 'A synthetic sheet fastened over the deck, lapped to shed water. It is the second line of defense when wind-driven rain gets past the surface.',
    why: 'Bargain builds skip the details here. We photograph every lap before it is covered.',
    link: 'replacement',
  },
  {
    key: 'ice',
    code: 'L-03',
    name: 'Ice & water shield',
    spec: 'A self-adhering membrane at eaves, valleys, and penetrations. It seals around fasteners and stays watertight when ice dams push water uphill.',
    why: 'Front Range freeze-thaw cycles make this layer non-negotiable at the eaves.',
    link: 'replacement',
  },
  {
    key: 'flashing',
    code: 'L-04',
    name: 'Flashing',
    spec: 'Formed metal at every transition: chimneys, walls, valleys, pipes. Water exits roofs at transitions, so transitions get metal, not sealant.',
    why: 'Most leaks we trace start at a transition, not in the field. Flashing is craftsmanship you can photograph.',
    link: 'repair',
  },
  {
    key: 'ridge',
    code: 'L-05',
    name: 'Ridge vent',
    spec: 'Exhaust at the peak. Warm, moist attic air rises and leaves here, continuously, quietly, for the life of the roof.',
    why: 'Trapped heat and moisture age a roof from below. Exhaust only works if intake feeds it.',
    link: 'inspections',
  },
  {
    key: 'vent',
    code: 'L-06',
    name: 'Intake ventilation',
    spec: 'Intake at the eaves. Balanced airflow, low in and high out, keeps the deck dry in winter and cool in summer.',
    why: 'Without intake, exhaust starves and pulls conditioned air from the house. We measure the balance.',
    link: 'inspections',
  },
];

export const MATERIALS: MaterialSystem[] = [
  {
    key: 'shingles',
    code: 'M-01',
    title: 'Architectural Shingles',
    fullTitle: 'Architectural Shingles',
    desc: 'Dimensional, laminated shingles with depth, shadow lines, and strong wind performance. The workhorse of American residential roofing, elevated.',
    img: '/images/architectural-shingle-roof.jpg',
    alt: 'Close-up view of newly installed charcoal dimensional architectural asphalt shingles with bronze step flashing and ridge cap',
    typicalLife: '25-30 yrs',
    weight: '240-360 lb/sq',
    weightShort: '240-360 lb',
    fireRating: 'Class A',
    windRating: 'Up to 130 mph',
    warranty: 'Per system, in writing',
    relativeCost: '$$',
    bestFor: 'most residential styles, balanced budget-to-lifespan value.',
    bestForShort: 'Most residential styles',
    estimateService: 'residential',
    priceRange: '$4.50 - $7.50',
    priceNote: 'Architectural / designer grades',
  },
  {
    key: 'metal',
    code: 'M-02',
    title: 'Standing Seam Metal',
    fullTitle: 'Standing Seam Metal',
    desc: 'Concealed-fastener panels with crisp vertical lines shed snow, resist uplift, and age gracefully. The signature of modern and mountain architecture.',
    img: '/images/roof-standing-seam.jpg',
    alt: 'Concealed-fastener matte charcoal standing seam metal roof with crisp vertical seams and snow guards',
    typicalLife: '40-70 yrs',
    weight: '100-150 lb/sq',
    weightShort: '100-150 lb',
    fireRating: 'Class A',
    windRating: '140+ mph',
    warranty: 'Per system, in writing',
    relativeCost: '$$$',
    bestFor: 'modern homes, mountain properties, heavy snow loads.',
    bestForShort: 'Modern / mountain, snow',
    estimateService: 'residential',
    priceRange: '$9.00 - $16.00',
    priceNote: 'Gauge and panel profile vary',
  },
  {
    key: 'slate',
    code: 'M-03',
    title: 'Natural Slate',
    fullTitle: 'Natural Slate',
    desc: 'Quarried stone with a service life measured in generations. Hand-set with copper flashing details. Structural review included before specification.',
    img: '/images/roof-heritage-slate.jpg',
    alt: 'Natural quarried slate roof courses laid across a heritage brick estate with brick chimneys',
    typicalLife: '75-150 yrs',
    weight: '800-1,500 lb/sq',
    weightShort: '800-1,500 lb',
    fireRating: 'Class A',
    windRating: '110+ mph',
    warranty: 'Per system, in writing',
    relativeCost: '$$$$$',
    bestFor: 'heritage estates and landmark properties, requires structural review.',
    bestForShort: 'Heritage estates',
    estimateService: 'residential',
    priceRange: '$15.00 - $30.00',
    priceNote: 'Structural review may apply',
  },
  {
    key: 'tile',
    code: 'M-04',
    title: 'Clay & Concrete Tile',
    fullTitle: 'Clay & Concrete Tile',
    desc: 'Barrel and flat profiles in fired clay or pigmented concrete bring texture, thermal mass, and Mediterranean or Southwestern character.',
    img: '/images/roof-terracotta-tile.jpg',
    alt: 'Close-up of barrel terracotta clay roof tiles showing overlapping water channels',
    typicalLife: '50-100 yrs',
    weight: '600-1,100 lb/sq',
    weightShort: '600-1,100 lb',
    fireRating: 'Class A',
    windRating: '125+ mph',
    warranty: 'Per system, in writing',
    relativeCost: '$$$$',
    bestFor: 'Mediterranean and Southwestern architecture, hot dry climates.',
    bestForShort: 'Mediterranean / SW',
    estimateService: 'residential',
    priceRange: '$10.00 - $18.00',
    priceNote: 'Underlayment and reinforcement',
  },
  {
    key: 'flat',
    code: 'M-05',
    title: 'Flat-Roof Systems',
    fullTitle: 'Flat-Roof Systems, TPO / EPDM',
    desc: 'Single-ply membranes with welded or taped seams, tapered insulation, and engineered drainage. The quiet workhorses of commercial roofing.',
    img: '/images/roof-epdm-commercial.jpg',
    alt: 'Low-slope commercial EPDM/TPO single-ply roof membrane with sealed parapet walls',
    typicalLife: '20-30 yrs',
    weight: '50-90 lb/sq',
    weightShort: '50-90 lb',
    fireRating: 'Class A*',
    windRating: 'System-rated',
    warranty: 'Per system, in writing',
    relativeCost: '$$-$$$',
    bestFor: 'commercial facilities and low-slope modern residences. *System-dependent.',
    bestForShort: 'Commercial, low-slope',
    estimateService: 'commercial',
    priceRange: '$6.00 - $12.00',
    priceNote: 'TPO / EPDM, insulation scope',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    num: '01',
    title: 'Consultation',
    duration: 'Day 0, walkthrough',
    description:
      "Your goals, budget, and the building's architecture, on site, not over the phone.",
    deliverable: 'Walkthrough notes',
  },
  {
    num: '02',
    title: 'Inspection',
    duration: 'Days 1-2, assessment',
    description:
      'Drone imagery, attic moisture scan, and a multi-point assessment of every layer.',
    deliverable: 'Photo inspection report',
    hasSampleReport: true,
  },
  {
    num: '03',
    title: 'Detailed estimate',
    duration: 'Days 3-5, proposal',
    description:
      'Line-item, fixed-price proposal with materials, flashing details, and warranty terms.',
    deliverable: 'Written fixed scope',
  },
  {
    num: '04',
    title: 'Installation',
    duration: 'Scheduled, weather-aware',
    description:
      'A dedicated crew, a named site lead, and a photo log of every layer before it is covered.',
    deliverable: 'Daily photo log',
  },
  {
    num: '05',
    title: 'Final inspection',
    duration: 'Completion, sign-off',
    description:
      'Multi-point sign-off, site magnet sweep, and warranty registration, filed and delivered.',
    deliverable: 'Warranty packet',
  },
];

export const PRICING_FACTORS: PricingFactor[] = [
  {
    num: '1',
    title: 'Roof size and pitch',
    description:
      'Larger areas and steeper slopes need more material, more labor, and more safety equipment.',
  },
  {
    num: '2',
    title: 'Material system',
    description:
      'Shingle, metal, slate, tile, and membrane systems carry different material and installation costs.',
  },
  {
    num: '3',
    title: 'Tear-off and decking condition',
    description:
      'Existing layers to remove and any rotted or spaced decking to replace change the scope.',
  },
  {
    num: '4',
    title: 'Access and complexity',
    description:
      'Height, landscaping, valleys, dormers, penetrations, and limited access affect labor time.',
  },
  {
    num: '5',
    title: 'Permits and insurance work',
    description:
      'Local permit fees and insurance documentation requirements are included in the written scope.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 0,
    code: 'Q.01',
    q: 'What affects the cost of a roof?',
    a: 'Roof size and pitch, material system, tear-off and decking condition, access and complexity, and permits and insurance work. That is why we quote from an inspection, not a phone guess, and why your proposal is line-item.',
    link: '/materials#pricing',
    linkText: 'See material pricing ranges',
  },
  {
    id: 1,
    code: 'Q.02',
    q: 'When should a roof be replaced rather than repaired?',
    a: 'When failures are systemic, such as widespread granule loss, recurring leaks at multiple points, brittle or curling shingles, or saturated underlayment, repairs stop being economical. An inspection with photo evidence gives you the honest math either way.',
    link: '#/estimate?intent=inspection',
    linkText: 'Schedule an inspection',
  },
  {
    id: 2,
    code: 'Q.03',
    q: 'How long does an installation take?',
    a: 'Most single-family replacements are completed in a few working days once scheduled. Slate, tile and commercial scopes run longer and are phased. Your proposal carries a written timeline before materials are ordered.',
    link: '/process',
    linkText: 'Explore our 5-phase process',
  },
  {
    id: 3,
    code: 'Q.04',
    q: 'What happens during an inspection?',
    a: 'A multi-point assessment of field, ridge, valleys, flashing, penetrations, gutters and drainage, plus drone imagery and an attic moisture and ventilation check. You receive a written report with photo evidence.',
    link: '#',
    sample: true,
    linkText: 'See a sample report',
  },
  {
    id: 4,
    code: 'Q.05',
    q: 'What warranties are provided?',
    a: 'Coverage varies by material system and manufacturer. We install complete assemblies with matching starter strips, underlayment, hip/ridge caps, and ventilation so system warranty terms apply to the entire roof.',
    link: '/process',
    linkText: 'Read warranty packet standards',
  },
  {
    id: 5,
    code: 'Q.06',
    q: 'What if it rains during my project?',
    a: 'Crews open only what can be dried-in the same day, carry staged tarps and monitor radar through the shift. If weather turns, the roof is sealed and the schedule shifts, never your protection.',
    link: '/process',
    linkText: 'See site-protection rules',
  },
  {
    id: 6,
    code: 'Q.07',
    q: 'Do Class 4 impact-resistant shingles lower Colorado insurance premiums?',
    a: 'Many Front Range carriers offer annual dwelling premium credits when switching to UL 2218 Class 4 impact-resistant shingles or qualified metal systems. We provide the signed manufacturer specification sheet for your policy renewal.',
    link: '/storm-claims',
    linkText: 'Read our Class 4 & storm guide',
  },
  {
    id: 7,
    code: 'Q.08',
    q: 'How do Denver and Front Range permits and municipal inspections work?',
    a: 'Colorado municipalities require mid-roof and final inspections to verify deck nailing, ice-and-water barrier placement, drip edge, and ventilation. We pull the permit, coordinate city inspectors, and include all permit costs in your fixed scope.',
    link: '/service-areas',
    linkText: 'Check city & county coverage',
  },
  {
    id: 8,
    code: 'Q.09',
    q: 'Can you install roofs during cold Front Range winter weather?',
    a: 'Yes, when air and surface temperatures meet manufacturer installation thresholds. On colder mornings we store shingles in heated staging, hand-seal perimeter tabs where required, and avoid installing brittle asphalt below safe temperature limits.',
    link: '/materials',
    linkText: 'Compare material cold ratings',
  },
  {
    id: 9,
    code: 'Q.10',
    q: 'Should I call a roofer or my insurance company first after hail?',
    a: 'Get a documented photo inspection first so you know whether damage exceeds your deductible before filing a claim inquiry. If an insurance claim is warranted, our adjuster-ready report gives you slope-by-slope evidence from day one.',
    link: '/storm-claims',
    linkText: 'See storm claim steps',
  },
];

export const REGIONS: ServiceRegion[] = [
  {
    key: 'metro',
    slug: 'denver-metro',
    title: 'Denver Metro',
    cities: [
      'Denver',
      'Aurora',
      'Lakewood',
      'Arvada',
      'Westminster',
      'Thornton',
      'Centennial',
      'Highlands Ranch',
      'Littleton',
      'Englewood',
    ],
    citiesSummary:
      'Denver · Aurora · Lakewood · Arvada · Westminster · Thornton · Centennial · Highlands Ranch · Littleton · Englewood',
    schedulingNote: 'Core-area dispatch, typically scheduled within 24-48 hours.',
    overview:
      'Our primary dispatch corridor across central Denver and surrounding metro municipalities. Full residential, commercial, and storm restoration coverage.',
    considerations: [
      'Front Range hail-belt Class 4 impact-resistant shingle and standing seam specifications',
      'City and County of Denver, Arapahoe, Jefferson, and Douglas County permit coordination',
      'Historic brick bungalow and flat-roof modern townhome flashing details',
    ],
  },
  {
    key: 'boulder',
    slug: 'boulder-north',
    title: 'Boulder & North',
    cities: [
      'Boulder',
      'Longmont',
      'Lafayette',
      'Louisville',
      'Erie',
      'Broomfield',
      'Superior',
    ],
    citiesSummary:
      'Boulder · Longmont · Lafayette · Louisville · Erie · Broomfield · Superior',
    schedulingNote: 'Dedicated northern metro crew scheduling.',
    overview:
      'Serving Boulder County and the US-36 corridor with high-wind uplift specifications and wildfire-resilient Class A assemblies.',
    considerations: [
      'Chinook high-wind uplift fastening schedules and concealed-clip standing seam systems',
      'Class A fire-rated assemblies and ember-resistant ridge/eave ventilation',
      'Strict municipal energy and cool-roof compliance where applicable',
    ],
  },
  {
    key: 'foothills',
    slug: 'foothills-mountain',
    title: 'Foothills & Mountain',
    cities: [
      'Golden',
      'Evergreen',
      'Conifer',
      'Bailey',
      'Idaho Springs',
      'Morrison',
    ],
    citiesSummary:
      'Golden · Evergreen · Conifer · Bailey · Idaho Springs · Morrison',
    schedulingNote: 'High-elevation and snow-load scheduling.',
    overview:
      'Engineered assemblies for steep terrain, heavy snow loads, and rapid freeze-thaw cycles from Golden up the I-70 and US-285 corridors.',
    considerations: [
      'Extended ice and water shield coverage beyond standard eave depths to combat ice damming',
      'Integrated snow retention systems on 24-gauge standing seam metal roofs',
      'Site access planning for steep mountain driveways and forested lots',
    ],
  },
  {
    key: 'north',
    slug: 'northern-colorado',
    title: 'Northern Colorado',
    cities: [
      'Fort Collins',
      'Loveland',
      'Greeley',
      'Windsor',
      'Timnath',
      'Berthoud',
    ],
    citiesSummary:
      'Fort Collins · Loveland · Greeley · Windsor · Timnath · Berthoud',
    schedulingNote: 'Northern Front Range corridor coverage.',
    overview:
      'Regional crews covering Larimer and Weld counties for residential replacements, agricultural/commercial low-slope systems, and hail restoration.',
    considerations: [
      'Hail-impact assessment and adjuster-standard photo documentation',
      'TPO and EPDM low-slope drainage upgrades for commercial facilities',
      'Balanced intake and ridge ventilation calibrated for extreme seasonal swings',
    ],
  },
];

export const SERVED_ZIPS: string[] = [
  '80202', '80203', '80204', '80205', '80206', '80207', '80209', '80210',
  '80211', '80212', '80214', '80215', '80216', '80218', '80219', '80220',
  '80221', '80222', '80223', '80224', '80226', '80227', '80228', '80229',
  '80230', '80231', '80232', '80233', '80234', '80235', '80236', '80237',
  '80238', '80239', '80241', '80246', '80247', '80249', '80260', '80290',
  '80293', '80294', '80010', '80011', '80012', '80013', '80014', '80015',
  '80016', '80017', '80018', '80019', '80020', '80021', '80022', '80023',
  '80024', '80025', '80026', '80027', '80030', '80031', '80033', '80034',
  '80035', '80036', '80037', '80038', '80040', '80041', '80042', '80044',
  '80045', '80046', '80047', '80104', '80108', '80109', '80110', '80111',
  '80112', '80113', '80120', '80121', '80122', '80123', '80124', '80125',
  '80126', '80127', '80128', '80129', '80130', '80134', '80138', '80301',
  '80302', '80303', '80304', '80305', '80310', '80401', '80403', '80419',
  '80421', '80422', '80433', '80439', '80465', '80501', '80503', '80504',
  '80516', '80530', '80534', '80537', '80538', '80542', '80543', '80547',
  '80549', '80550', '80601', '80602', '80603', '80640', '80642', '80643',
  '80644', '80645', '80646', '80648', '80649', '80650', '80651', '80652',
  '80653', '80654',
];

export const INTENTS: Record<EstimateIntent, string> = {
  estimate: 'Free estimate',
  inspection: 'Roof inspection',
  storm: 'Storm response',
  references: 'References request',
  other: 'Something else',
};

export const DEMO_CREDENTIALS: CredentialRecord[] = [
  {
    key: 'licensed',
    code: 'CRED-01',
    label: 'Licensed Contractor (Demo)',
    identifier: 'CO-DEN-408291',
    detail: 'Colorado Front Range municipal & state roofing registration.',
  },
  {
    key: 'insured',
    code: 'CRED-02',
    label: 'Coverage & Workers Comp (Demo)',
    identifier: '$2M GL · Summit Trade Mutual',
    detail: 'Commercial general liability and full crew workers compensation.',
  },
  {
    key: 'manufacturer',
    code: 'CRED-03',
    label: 'System Qualifications (Demo)',
    identifier: 'Master Shingle & 24-Ga Seam',
    detail: 'Architectural asphalt, concealed-clip metal, and single-ply assemblies.',
  },
  {
    key: 'warranty',
    code: 'CRED-04',
    label: 'Written Workmanship (Demo)',
    identifier: '15-Year Workmanship + System',
    detail: 'Printed exclusions, flashing scope, and warranty registration packet.',
  },
];

export const DEMO_ACHIEVEMENTS: DemoAchievement[] = [
  {
    value: '1,420+',
    label: 'Inspections Logged',
    note: 'Photo-documented Front Range roofs (Demo)',
  },
  {
    value: '18 yrs',
    label: 'Front Range Tenure',
    note: 'Founded 2008 · Denver operations (Demo)',
  },
  {
    value: 'NRCA / CRA',
    label: 'Trade Alignment',
    note: 'Following national & Colorado code specs',
  },
  {
    value: '98.4%',
    label: 'Punch-Free Sign-Off',
    note: 'Multi-point final walkthrough rate (Demo)',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'mark-callahan',
    code: 'CREW-01',
    name: 'Mark Callahan',
    role: 'Founder & Senior Estimator',
    years: 18,
    specialty: 'System Specification · Written Scopes',
    bio: 'Started framing and decking homes along the Front Range in 2008. Walks steep-slope residential roofs in person and signs every fixed-scope proposal.',
    img: '/images/crew-mark-callahan.jpg',
    alt: 'Portrait of Mark Callahan, Founder and Senior Estimator, holding rolled roof blueprints on a Denver job site',
  },
  {
    id: 'mateo-morales',
    code: 'CREW-02',
    name: 'Mateo Morales',
    role: 'Field Superintendent',
    years: 14,
    specialty: 'Tear-Off Sequencing · Valley Metal',
    bio: 'Runs daily crew staging, deck sheathing replacement, and ice-and-water membrane laps across Denver Metro. Oversees site protection and final magnet sweeps.',
    img: '/images/crew-mateo-morales.jpg',
    alt: 'Portrait of Mateo Morales, Field Superintendent, wearing safety vest and work belt in front of a newly shingled roof',
  },
  {
    id: 'hannah-kowalski',
    code: 'CREW-03',
    name: 'Hannah Kowalski',
    role: 'Lead Inspector & Drone Specialist',
    years: 10,
    specialty: 'Thermal Moisture Scans · Aerial Surveys',
    bio: 'Directs eight-point physical, attic, and UAV roof assessments across residential and HOA properties, turning field findings into same-week photo reports.',
    img: '/images/crew-hannah-kowalski.jpg',
    alt: 'Portrait of Hannah Kowalski, Lead Roof Inspector, holding an inspection tablet beside a mapping drone overlooking Front Range rooftops',
  },
  {
    id: 'devon-brooks',
    code: 'CREW-04',
    name: 'Devon Brooks',
    role: 'Commercial & Storm Operations Lead',
    years: 12,
    specialty: 'TPO / EPDM Low-Slope · Hail Claims',
    bio: 'Phases low-slope commercial membrane assemblies around active tenants and leads 24/7 Front Range storm dry-in crews and adjuster walkthroughs.',
    img: '/images/crew-devon-brooks.jpg',
    alt: 'Portrait of Devon Brooks, Commercial and Storm Operations Lead, standing on a white TPO commercial flat roof with metal coping',
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'They walked the roof with me every evening, and the final inspection was more thorough than our home inspection.',
    author: 'Sarah McAllister',
    detail: 'Wash Park · Roof replacement',
  },
  {
    quote:
      'Our tenants never lost a day of business. Phased install, daily cleanup, and a project manager who answered the phone.',
    author: 'Daniel Okafor',
    detail: 'Baker · Commercial TPO',
  },
  {
    quote:
      'After the hailstorm they handled the documentation and the rebuild. Eleven days, tarp to sign-off.',
    author: 'Priya Ramanathan',
    detail: 'Highlands Ranch · Storm restoration',
  },
];

export const SAMPLE_REPORT_META = {
  property: '1428 S. Steele St., Denver, CO',
  date: 'October 14, 2025 (Demo Sample)',
  inspector: 'Hannah Kowalski',
  summaryNote:
    'Demonstration inspection report illustrating our standard 8-point field, flashing, and attic moisture format.',
};

export const SAMPLE_REPORT_ROWS: Array<{
  label: string;
  status: 'Good' | 'Monitor' | 'Repair';
}> = [
  { label: 'Field shingles, granule loss', status: 'Good' },
  { label: 'Ridge cap and hip', status: 'Good' },
  { label: 'Valley metal and sealant', status: 'Monitor' },
  { label: 'Chimney flashing', status: 'Repair' },
  { label: 'Pipe boot penetrations', status: 'Monitor' },
  { label: 'Gutters and drainage', status: 'Good' },
  { label: 'Attic moisture and ventilation', status: 'Good' },
  { label: 'Ice and water shield at eaves', status: 'Good' },
];

export const SAMPLE_REPORT_PHOTOS: ReportEvidencePhoto[] = [
  {
    code: 'IMG-01',
    label: 'South slope dimensional shingle field',
    status: 'Good',
    img: '/images/architectural-shingle-roof.jpg',
    alt: 'Field shingle overlap and step flashing along south roof slope',
  },
  {
    code: 'IMG-02',
    label: 'Standing seam snow-guard & ridge vent',
    status: 'Good',
    img: '/images/roof-standing-seam.jpg',
    alt: 'Standing seam panel ridges and eave snow retention rails',
  },
  {
    code: 'IMG-03',
    label: 'Chimney saddle & copper valley counter-flashing',
    status: 'Repair',
    img: '/images/roof-craftsman-shingles.jpg',
    alt: 'Brick chimney flashing and copper valley metal detail requiring counter-flashing reseal',
  },
  {
    code: 'IMG-04',
    label: 'Synthetic underlayment lap prior to tear-off close',
    status: 'Monitor',
    img: '/images/roof-replacement-crew.jpg',
    alt: 'Roofing crew fastening synthetic underlayment across inspected plywood decking',
  },
];

export const INSPECTION_STANDARDS: InspectionStandard[] = [
  {
    code: 'INSP-01',
    title: 'Decking & Moisture Probe',
    summary:
      'Attic truss spaces, soffit intakes, bath exhaust vents, and roof decking underside are checked for dark staining, active moisture readings, or frost condensation before any exterior tear-off begins.',
    deliverable: 'Attic airflow & moisture notes',
  },
  {
    code: 'INSP-02',
    title: 'Slope, Field & Hail Grid',
    summary:
      'Each compass elevation (North, South, East, West) is chalked in standard test squares to document granule loss, fastener pull-through, crease lines, or functional hail fractures.',
    deliverable: 'Dated elevation test photos',
  },
  {
    code: 'INSP-03',
    title: 'Flashing, Valleys & Penetrations',
    summary:
      'Step flashing along dormers, masonry chimney counter-flashing, plumbing pipe boots, skylights, and open-valley metal seams are inspected close-up for dried caulk or lifted laps.',
    deliverable: 'Penetration & metal condition map',
  },
  {
    code: 'INSP-04',
    title: 'High-Resolution UAV Mapping',
    summary:
      'Steep pitches, slate courses, and multi-wing commercial membranes are photographed orthogonally from above so homeowners inspect every elevation safely from ground level.',
    deliverable: 'Annotated aerial roof plan',
  },
];

export const SITE_PROTECTION_RULES: SiteProtectionRule[] = [
  {
    code: 'SITE-01',
    title: 'Single-Day Dry-In Ceiling',
    detail:
      'No crew strips more decking than can be dried-in with synthetic underlayment and ice-and-water barrier before dusk.',
  },
  {
    code: 'SITE-02',
    title: 'Foundation, AC & Garden Shielding',
    detail:
      'Plywood panels lean cleanly over AC condensers and fragile window wells, with catch tarps spanning patios and landscaping beds.',
  },
  {
    code: 'SITE-03',
    title: 'Triple-Pass Magnet Sweeps',
    detail:
      'Magnetic rolling bars sweep driveways, walkways, and lawn perimeters mid-project, post-clean-up, and during final walkthrough.',
  },
  {
    code: 'SITE-04',
    title: 'Layered Photo & Code Sign-Off',
    detail:
      'Decking repair sheets, ice-barrier widths, valley pans, and ridge ventilation cuts are photographed open before surface shingles cover them.',
  },
];

export const STORM_CLAIM_STAGES: StormClaimStage[] = [
  {
    step: '01',
    timing: 'Hour 0 - Day 1',
    title: 'Emergency Dry-In & Tarp Protection',
    summary:
      'When hail or straight-line winds pierce a roof, crews dispatch around the clock to install weighted or furred tarps without driving unnecessary fasteners into salvageable surfaces.',
    documentation: 'Emergency stabilization log + timestamped water-entry photos',
  },
  {
    step: '02',
    timing: 'Day 1 - Day 2',
    title: 'Forensic Inspection Before Filing',
    summary:
      'Before opening a policy claim inquiry, our inspector documents directional hail hits across every slope and soft-metal fixture so you see honest repair-vs-claim math upfront.',
    documentation: 'Slope-by-slope hail grid & adjuster-ready PDF packet',
  },
  {
    step: '03',
    timing: 'Adjuster Visit',
    title: 'On-Site Walkthrough & Code Parity',
    summary:
      'Your field estimator meets the insurance adjuster on the roof to confirm test squares, local code requirements (drip edge, ice-and-water shield, starter strips), and accessory allowances.',
    documentation: 'Line-item Xactimate-aligned supplement package',
  },
  {
    step: '04',
    timing: 'Rebuild & Closeout',
    title: 'Code-Compliant Rebuild & Depreciation Release',
    summary:
      'We build the approved system with optional UL 2218 Class 4 upgrades, photograph open layers, and submit final completion invoices and certificate of completion for carrier recoverable depreciation.',
    documentation: 'Completion invoice, layer photos & Class 4 insurance letter',
  },
];

export const HAIL_ASSESSMENT_CHECKLIST: HailComparisonRow[] = [
  {
    category: 'Primary Mat',
    title: 'Functional Hail Fracture vs. Blistering',
    inspectionNote:
      'We check for crushed fiberglass mat matting and soft bruising beneath displaced granules rather than ordinary sun-aging blisters.',
    adjusterStandard: '10x10-ft directional test squares per compass slope',
  },
  {
    category: 'Collateral Metal',
    title: 'Soft Metal Spatter & Dents',
    inspectionNote:
      'Aluminum box vents, turtle caps, gutter aprons, and soft copper valleys hold clean hailstone diameter impressions matching storm paths.',
    adjusterStandard: 'Macro scale ruler measurements + elevation direction',
  },
  {
    category: 'Wind Uplift',
    title: 'Creased Tabs & Seal-Strip Failure',
    inspectionNote:
      'High-wind chinook gusts break factory thermal adhesive strips and fold tabs upward, leaving horizontal mat fractures along the seal line.',
    adjusterStandard: 'Gently lifted tab test photos + tear documentation',
  },
  {
    category: 'Colorado Code',
    title: 'Eave Ice-Barrier, Drip Edge & Flashing',
    inspectionNote:
      'Most Colorado jurisdictions enforce mandatory ice-and-water shield (24 inches inside warm wall) and full drip-edge metal on tear-off rebuilds.',
    adjusterStandard: 'Published municipal ordinance & manufacturer spec sheets',
  },
];
