import CtaSection from '@/components/sections/CtaSection';
import WorkSection from '@/components/sections/WorkSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr } from '@/components/ui/SummitIcons';
import { PROCESS_PHASES } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import type { ProjectFilter } from '@/types/roofing';

export const metadata = buildPageMetadata({
  title: 'Front Range Roofing Projects',
  description:
    'Filter Summit Roofing Co. completed residential, commercial, and hail restoration case studies across Evergreen, Wash Park, Golden, Boulder, Highlands Ranch, and Fort Collins.',
  path: '/projects',
});

const VALID_FILTERS: ProjectFilter[] = [
  'all',
  'residential',
  'commercial',
  'restoration',
];

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const initialFilter: ProjectFilter = VALID_FILTERS.includes(
    filter as ProjectFilter,
  )
    ? (filter as ProjectFilter)
    : 'all';

  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Projects', item: '/projects' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Projects' }]} />
          <span className="sheet-tag">
            <b>S-05</b> Work · Shingle courses
          </span>
          <h1>
            A contact sheet of <span className="em-verdigris">rooflines.</span>
          </h1>
          <p className="lead">
            Every Colorado Front Range project sheet records the full assembly:
            scope, gauge or membrane specification, timeline, before-and-after
            plates, and the five documents delivered to the owner.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink variant="ghost" href="/materials">
              Compare roofing materials
            </ButtonLink>
            <ButtonLink variant="ghost" href="/process">
              See inspection standards
            </ButtonLink>
          </div>
        </div>
      </section>

      <WorkSection directLinks initialFilter={initialFilter} />

      <section className="section" aria-labelledby="recordsTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>RECORDS</b> Standard closeout packet
              </span>
              <h2 id="recordsTitle">
                Five documents delivered on every build
              </h2>
            </div>
            <p className="section-note">
              Illustrative Front Range portfolio. Click any plate above for
              before-and-after documentation, cost bands, and site notes.
            </p>
          </div>

          <div className="records-ledger">
            {PROCESS_PHASES.map((phase) => (
              <div className="record-cell" key={phase.num}>
                <span className="cred-code">DOC-{phase.num}</span>
                <h3>{phase.deliverable}</h3>
                <p>{phase.description}</p>
              </div>
            ))}
          </div>

          <div className="m-actions" style={{ marginTop: 26 }}>
            <ButtonLink variant="ghost" href="/process" icon={<IconArrowUr />}>
              Explore 5-phase documentation
            </ButtonLink>
            <ButtonLink
              variant="ghost"
              href="/storm-claims"
              icon={<IconArrowUr />}
            >
              Read storm restoration guide
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
