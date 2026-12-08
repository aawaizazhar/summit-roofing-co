import type { ServiceRegion } from '@/types/roofing';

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
