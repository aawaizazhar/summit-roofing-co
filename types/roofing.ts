export type ServiceSlug =
  | 'residential'
  | 'commercial'
  | 'replacement'
  | 'repair'
  | 'inspections'
  | 'storm';

export type ProjectFilter = 'all' | 'residential' | 'commercial' | 'restoration';

export type AnatomyLayerKey =
  | 'surface'
  | 'under'
  | 'ice'
  | 'flashing'
  | 'ridge'
  | 'vent';

export type MaterialKey = 'shingles' | 'metal' | 'slate' | 'tile' | 'flat';

export type RegionKey = 'metro' | 'boulder' | 'foothills' | 'north';

export type EstimateIntent =
  | 'estimate'
  | 'inspection'
  | 'storm'
  | 'references'
  | 'other';

export type LegalKind = 'privacy' | 'terms' | 'notice';

export interface ServiceItem {
  key: ServiceSlug;
  code: string;
  title: string;
  shortDesc: string;
  desc: string;
  includes: string[];
  timeline: string;
  materials: string;
  filter: ProjectFilter;
  img: string;
  width: number;
  height: number;
  alt: string;
  plateClass: string;
}

export interface ProjectItem {
  key: string;
  code: string;
  title: string;
  cat: string;
  catKey: Exclude<ProjectFilter, 'all'>;
  loc: string;
  regionKey: RegionKey;
  materialLabel: string;
  service: ServiceSlug;
  img: string;
  alt: string;
  beforeImg: string;
  beforeAlt: string;
  beforeCaption: string;
  afterCaption: string;
  scope: string;
  materials: string;
  timeline: string;
  cost: string;
  docs: string[];
  story: string;
}

export interface CredentialRecord {
  key: 'licensed' | 'insured' | 'manufacturer' | 'warranty';
  code: string;
  label: string;
  identifier: string;
  detail: string;
}

export interface DemoAchievement {
  value: string;
  label: string;
  note: string;
}

export interface CrewMember {
  id: string;
  code: string;
  name: string;
  role: string;
  years: number;
  specialty: string;
  bio: string;
  img: string;
  alt: string;
}

export interface ReportEvidencePhoto {
  code: string;
  label: string;
  status: 'Good' | 'Monitor' | 'Repair';
  img: string;
  alt: string;
}

export interface AnatomyLayer {
  key: AnatomyLayerKey;
  code: string;
  name: string;
  spec: string;
  why: string;
  link: ServiceSlug;
}

export interface MaterialSystem {
  key: MaterialKey;
  code: string;
  title: string;
  fullTitle: string;
  desc: string;
  img: string;
  alt: string;
  typicalLife: string;
  weight: string;
  weightShort: string;
  fireRating: string;
  windRating: string;
  warranty: string;
  relativeCost: string;
  bestFor: string;
  bestForShort: string;
  estimateService: ServiceSlug;
  priceRange: string;
  priceNote: string;
}

export interface FaqItem {
  id: number;
  code: string;
  q: string;
  a: string;
  link: string;
  linkText: string;
  sample?: boolean;
}

export interface ServiceRegion {
  key: RegionKey;
  slug: string;
  title: string;
  cities: string[];
  citiesSummary: string;
  schedulingNote: string;
  overview: string;
  considerations: string[];
}

export interface ProcessPhase {
  num: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
  hasSampleReport?: boolean;
}

export interface PricingFactor {
  num: string;
  title: string;
  description: string;
}

export interface EstimateFormValues {
  name: string;
  email: string;
  phone: string;
  zip: string;
  type: string;
  service: string;
  intent: EstimateIntent;
  area: string;
  msg: string;
}

export interface CtaFormValues {
  name: string;
  phone: string;
  email: string;
  zip: string;
  service: string;
  message: string;
}

export interface AttachedPhoto {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface InspectionStandard {
  code: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface SiteProtectionRule {
  code: string;
  title: string;
  detail: string;
}

export interface StormClaimStage {
  step: string;
  timing: string;
  title: string;
  summary: string;
  documentation: string;
}

export interface HailComparisonRow {
  category: string;
  title: string;
  inspectionNote: string;
  adjusterStandard: string;
}

export interface ModalRouteState {
  type: 'service' | 'project' | 'estimate' | 'sample' | 'legal';
  key?: string;
  params?: Record<string, string>;
}
