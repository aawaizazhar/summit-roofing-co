import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section
      className="page-hero tar-sheet"
      style={{ minHeight: '70vh', display: 'grid', alignItems: 'center' }}
    >
      <div className="container">
        <span className="sheet-tag">
          <b>404</b> Sheet not found
        </span>
        <h1 style={{ marginTop: 18 }}>
          That roofline is not on the{' '}
          <span className="em-verdigris">plan.</span>
        </h1>
        <p className="lead" style={{ marginTop: 18 }}>
          The page you requested does not exist or may have moved. Return to
          the main overview or open a service sheet below.
        </p>
        <div className="page-hero-actions" style={{ marginTop: 28 }}>
          <ButtonLink variant="primary" href="/">
            Back to homepage
          </ButtonLink>
          <ButtonLink variant="secondary" inverse href="/services">
            Browse services
          </ButtonLink>
          <ButtonLink variant="ghost" inverse href="/free-estimate">
            Request a Free Estimate
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
