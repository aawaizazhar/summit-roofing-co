import type { EstimateIntent, ServiceSlug } from '@/types/roofing';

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
  phoneDisplay: '(303) 555-0192',
  phoneHref: 'tel:+13035550192',
  placeholderEmail: 'dispatch@summitroof-demo.example',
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

export const SERVICE_TITLES: Record<ServiceSlug, string> = {
  residential: 'Residential Roofing',
  commercial: 'Commercial Roofing',
  replacement: 'Roof Replacement',
  repair: 'Roof Repair',
  inspections: 'Roof Inspections',
  storm: 'Storm Damage Restoration',
};

export const SERVICE_NAV_LIST: Array<{
  key: ServiceSlug;
  code: string;
  title: string;
}> = [
  { key: 'residential', code: 'S.01', title: 'Residential Roofing' },
  { key: 'commercial', code: 'S.02', title: 'Commercial Roofing' },
  { key: 'replacement', code: 'S.03', title: 'Roof Replacement' },
  { key: 'repair', code: 'S.04', title: 'Roof Repair' },
  { key: 'inspections', code: 'S.05', title: 'Roof Inspections' },
  { key: 'storm', code: 'S.06', title: 'Storm Damage Restoration' },
];

export const VALID_SERVICE_KEYS = new Set<string>(Object.keys(SERVICE_TITLES));

export const VALID_PROJECT_KEYS = new Set<string>([
  'meridian',
  'halston',
  'cedar',
  'wexley',
  'northgate',
  'birchwood',
]);

export const INTENTS: Record<EstimateIntent, string> = {
  estimate: 'Free estimate',
  inspection: 'Roof inspection',
  storm: 'Storm response',
  references: 'References request',
  other: 'Something else',
};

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
