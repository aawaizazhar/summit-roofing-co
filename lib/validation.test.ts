import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CREW_MEMBERS,
  DEMO_ACHIEVEMENTS,
  DEMO_CREDENTIALS,
  FAQS,
  HAIL_ASSESSMENT_CHECKLIST,
  INDEX_NAV_ITEMS,
  INSPECTION_STANDARDS,
  MATERIALS,
  PROJECTS,
  REGIONS,
  SAMPLE_REPORT_META,
  SAMPLE_REPORT_PHOTOS,
  SAMPLE_TESTIMONIALS,
  SERVICES,
  SITE_INFO,
  SITE_PROTECTION_RULES,
  STORM_CLAIM_STAGES,
} from '../data/roofing';
import sitemap from '../app/sitemap';
import { buildPageMetadata } from './seo';
import {
  buildCtaMailto,
  buildEstimateMailto,
  buildEstimateSummaryText,
  findRegionBySlug,
  getNextInspectionDate,
  isServedZip,
  isValidEmail,
  isValidPhone,
  isValidZip,
  parseHashRoute,
  resolveInitialEstimateState,
  validateCtaForm,
  validateEstimateForm,
  validatePhotoAttachment,
} from './validation';

test('ZIP code validation and Front Range coverage lookup', () => {
  assert.equal(isValidZip('80202'), true);
  assert.equal(isValidZip('8020'), false);
  assert.equal(isValidZip('abcde'), false);
  assert.equal(isServedZip('80202'), true);
  assert.equal(isServedZip('80301'), true);
  assert.equal(isServedZip('90210'), false);
});

test('Next inspection date adds 3 days cleanly', () => {
  const base = new Date('2026-06-01T12:00:00Z');
  const label = getNextInspectionDate(base);
  assert.ok(label.includes('Jun'));
  assert.ok(label.includes('4'));
});

test('Email and phone validation', () => {
  assert.equal(isValidEmail('requester-one@demo-mail.example'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidPhone('(303) 555-0101'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('Estimate form validation flags missing/invalid required fields', () => {
  const bad = validateEstimateForm({
    name: 'A',
    email: 'bad',
    phone: '',
    zip: '802',
    type: 'Residential',
    service: '',
    intent: 'estimate',
    area: '',
    msg: '',
  });
  assert.deepEqual(bad, {
    name: true,
    email: true,
    zip: true,
    service: true,
  });

  const good = validateEstimateForm({
    name: 'Jordan Hale',
    email: 'requester-one@demo-mail.example',
    phone: '',
    zip: '80202',
    type: 'Residential',
    service: 'residential',
    intent: 'estimate',
    area: 'Wash Park',
    msg: 'Hail check',
  });
  assert.deepEqual(good, {});
});

test('Inline CTA form validation requires valid phone, email, zip, name', () => {
  const bad = validateCtaForm({
    name: '',
    phone: '123',
    email: 'nope',
    zip: '12',
    service: 'Roof replacement',
    message: '',
  });
  assert.deepEqual(bad, {
    name: true,
    phone: true,
    email: true,
    zip: true,
  });

  const good = validateCtaForm({
    name: 'Sarah M.',
    phone: '303-555-0192',
    email: 'requester-two@demo-mail.example',
    zip: '80209',
    service: 'Roof replacement',
    message: 'Shingle wear',
  });
  assert.deepEqual(good, {});
});

test('Summary text and mailto builders include expected fields', () => {
  const text = buildEstimateSummaryText(
    {
      name: 'Jordan Hale',
      email: 'requester-one@demo-mail.example',
      phone: '3035550101',
      zip: '80202',
      type: 'Residential',
      service: 'residential',
      intent: 'inspection',
      area: 'Wash Park',
      msg: 'Ridge cap check',
    },
    ['roof1.jpg'],
  );
  assert.ok(text.includes('Request: Roof inspection'));
  assert.ok(text.includes('Service: Residential Roofing'));
  assert.ok(text.includes('Photos to attach (1): roof1.jpg'));

  const mailto = buildEstimateMailto({
    name: 'Jordan Hale',
    email: 'requester-one@demo-mail.example',
    phone: '',
    zip: '80202',
    type: 'Residential',
    service: 'storm',
    intent: 'storm',
    area: '',
    msg: '',
  });
  assert.ok(mailto.startsWith('mailto:dispatch@summitroof-demo.example?'));
  assert.ok(mailto.includes('Storm%20Damage%20Restoration'));

  const ctaMail = buildCtaMailto({
    name: 'Priya R.',
    phone: '(303) 555-0199',
    email: 'requester-three@demo-mail.example',
    zip: '80126',
    service: 'Storm damage',
    message: 'Hail dents',
  });
  assert.ok(ctaMail.includes('80126'));
});

test('Hash route parser and estimate state initializer', () => {
  assert.deepEqual(parseHashRoute('#/service/residential'), {
    type: 'service',
    key: 'residential',
    params: {},
  });
  assert.deepEqual(parseHashRoute('#/project/meridian'), {
    type: 'project',
    key: 'meridian',
    params: {},
  });
  assert.deepEqual(parseHashRoute('#/estimate?intent=inspection&zip=80202'), {
    type: 'estimate',
    params: { intent: 'inspection', zip: '80202' },
  });
  assert.equal(parseHashRoute('#/unknown/foo'), null);

  assert.deepEqual(
    resolveInitialEstimateState({ intent: 'inspection', zip: '80202' }),
    {
      intent: 'inspection',
      service: '',
      type: 'Residential',
      zip: '80202',
    },
  );
  assert.deepEqual(
    resolveInitialEstimateState({ service: 'storm', type: 'commercial' }),
    {
      intent: 'storm',
      service: 'storm',
      type: 'Commercial',
      zip: '',
    },
  );
});

test('Photo attachment validator enforces count, type, and 8MB limit', () => {
  assert.equal(
    validatePhotoAttachment({ name: 'a.jpg', type: 'image/jpeg', size: 1024 }, 0),
    null,
  );
  assert.ok(
    validatePhotoAttachment({ name: 'a.jpg', type: 'image/jpeg', size: 1024 }, 3),
  );
  assert.ok(
    validatePhotoAttachment(
      { name: 'doc.pdf', type: 'application/pdf', size: 1024 },
      0,
    ),
  );
  assert.ok(
    validatePhotoAttachment(
      { name: 'huge.png', type: 'image/png', size: 9 * 1024 * 1024 },
      0,
    ),
  );
});

test('Region slug lookup finds matching regions', () => {
  assert.equal(findRegionBySlug('denver-metro')?.title, 'Denver Metro');
  assert.equal(findRegionBySlug('foothills-mountain')?.title, 'Foothills & Mountain');
  assert.equal(findRegionBySlug('does-not-exist'), null);
});

test('Roofing catalog contains 4 crew profiles, realistic demo credentials, and zero bracketed placeholders', () => {
  assert.equal(CREW_MEMBERS.length, 4);
  assert.equal(CREW_MEMBERS[0].name, SITE_INFO.founderName);
  assert.equal(DEMO_CREDENTIALS.length, 4);
  assert.equal(DEMO_ACHIEVEMENTS.length, 4);
  assert.equal(SAMPLE_REPORT_PHOTOS.length, 4);

  const leafStrings: string[] = [];
  const collectStrings = (val: unknown): void => {
    if (typeof val === 'string') {
      leafStrings.push(val);
    } else if (Array.isArray(val)) {
      val.forEach(collectStrings);
    } else if (val && typeof val === 'object') {
      Object.values(val).forEach(collectStrings);
    }
  };
  collectStrings({
    SITE_INFO,
    SERVICES,
    PROJECTS,
    MATERIALS,
    REGIONS,
    DEMO_CREDENTIALS,
    DEMO_ACHIEVEMENTS,
    CREW_MEMBERS,
    SAMPLE_TESTIMONIALS,
    SAMPLE_REPORT_META,
    SAMPLE_REPORT_PHOTOS,
    FAQS,
    INDEX_NAV_ITEMS,
    INSPECTION_STANDARDS,
    SITE_PROTECTION_RULES,
    STORM_CLAIM_STAGES,
    HAIL_ASSESSMENT_CHECKLIST,
  });

  const combinedText = leafStrings.join('\n');
  assert.equal(
    /\[[^\]]+\]/.test(combinedText),
    false,
    'Expected zero bracketed placeholder tokens in roofing catalog',
  );
  assert.equal(
    /unsplash\.com|picsum\.photos/.test(combinedText),
    false,
    'Expected zero external stock URLs in roofing catalog',
  );
  assert.equal(
    /—/.test(combinedText),
    false,
    'Expected zero em-dashes in roofing catalog',
  );
});

test('All local roofing image references exist under public/', () => {
  const imagePaths = new Set<string>([
    SITE_INFO.heroImage,
    SITE_INFO.ogImage,
    ...Object.values(SERVICES).map((s) => s.img),
    ...PROJECTS.flatMap((p) => [p.img, p.beforeImg]),
    ...MATERIALS.map((m) => m.img),
    ...CREW_MEMBERS.map((c) => c.img),
    ...SAMPLE_REPORT_PHOTOS.map((r) => r.img),
  ]);

  for (const rel of imagePaths) {
    assert.ok(rel.startsWith('/images/'), `Expected local /images/ path: ${rel}`);
    const fullPath = path.join(process.cwd(), 'public', rel.replace(/^\//, ''));
    assert.ok(fs.existsSync(fullPath), `Missing image asset on disk: ${fullPath}`);
  }
});

test('All portfolio projects are localized to Colorado Front Range regions', () => {
  assert.equal(PROJECTS.length, 6);
  const validRegions = new Set(REGIONS.map((r) => r.key));
  const coveredRegions = new Set<string>();
  for (const proj of PROJECTS) {
    assert.ok(proj.loc.includes('CO'), `Expected Colorado location on ${proj.key}: ${proj.loc}`);
    assert.ok(validRegions.has(proj.regionKey), `Invalid regionKey on ${proj.key}: ${proj.regionKey}`);
    coveredRegions.add(proj.regionKey);
  }
  assert.equal(coveredRegions.size, REGIONS.length, 'Expected every region covered by at least one project');
});

test('FAQs, inspection standards, site protection, and storm claims datasets are complete', () => {
  assert.equal(FAQS.length, 10);
  for (const faq of FAQS) {
    assert.equal(faq.link.includes('/reviews'), false, `Stale /reviews link found in FAQ ${faq.code}`);
  }
  assert.equal(INSPECTION_STANDARDS.length, 4);
  assert.equal(SITE_PROTECTION_RULES.length, 4);
  assert.equal(STORM_CLAIM_STAGES.length, 4);
  assert.equal(HAIL_ASSESSMENT_CHECKLIST.length, 4);
});

test('Sitemap excludes consolidated /reviews and includes dedicated /process and /storm-claims routes', () => {
  const urls = sitemap().map((entry) => new URL(entry.url).pathname);
  assert.equal(urls.includes('/reviews'), false);
  for (const required of [
    '/',
    '/about',
    '/services',
    '/storm-claims',
    '/projects',
    '/process',
    '/materials',
    '/service-areas',
    '/faqs',
    '/contact',
    '/free-estimate',
  ]) {
    assert.ok(urls.includes(required), `Missing required route in sitemap: ${required}`);
  }
});

test('buildPageMetadata avoids double brand suffix while keeping full OpenGraph titles', () => {
  const std = buildPageMetadata({
    title: 'Process & Inspection',
    description: 'Inspection details',
    path: '/process',
  });
  assert.equal(std.title, 'Process & Inspection');
  assert.equal(std.openGraph?.title, 'Process & Inspection | Summit Roofing Co.');

  const branded = buildPageMetadata({
    title: 'Contact Summit Roofing Co.',
    description: 'Contact details',
    path: '/contact',
  });
  assert.deepEqual(branded.title, { absolute: 'Contact Summit Roofing Co.' });
  assert.equal(branded.openGraph?.title, 'Contact Summit Roofing Co.');
});
