import CtaSection from '@/components/sections/CtaSection';
import FaqSection from '@/components/sections/FaqSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr } from '@/components/ui/SummitIcons';
import { FAQS } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd, getFaqPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Straight answers on Colorado roof replacement vs repair, winter installation, Class 4 hail credits, Denver permits, inspection process, warranties, and pricing factors.',
  path: '/faqs',
});

export default function FaqsPage() {
  const faqLd = getFaqPageJsonLd();
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'FAQs', item: '/faqs' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'FAQs' }]} />
          <span className="sheet-tag">
            <b>S-10</b> Questions
          </span>
          <h1>
            Straight <span className="em-verdigris">answers.</span>
          </h1>
          <p className="lead">
            Ten practical Front Range questions covering pricing factors,
            repair-vs-replace decisions, winter weather installs, Class 4
            shingle discounts, municipal permitting, and hail claims.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink variant="ghost" href="/materials">
              Material comparison &amp; pricing
            </ButtonLink>
            <ButtonLink variant="ghost" href="/storm-claims">
              Storm &amp; hail guide
            </ButtonLink>
          </div>
        </div>
      </section>

      <FaqSection directLinks />

      <section
        className="section"
        style={{
          background: 'var(--chalk-2)',
          borderTop: '1px solid var(--rule)',
        }}
        aria-labelledby="faqDirectoryTitle"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>INDEX</b> Full Q&amp;A ledger
              </span>
              <h2 id="faqDirectoryTitle">
                Complete Front Range reference directory
              </h2>
            </div>
            <p className="section-note">
              All ten field questions printed together for quick review before
              scheduling an estimate.
            </p>
          </div>

          <div className="faq-directory-grid">
            {FAQS.map((item) => {
              const resolvedHref = item.link.startsWith('#/estimate')
                ? `/free-estimate?${item.link.split('?')[1] || ''}`
                : item.sample
                  ? '/process#standards'
                  : item.link;

              return (
                <article className="sub-card faq-dir-card" key={item.id}>
                  <span className="cred-code">{item.code}</span>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                  <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                    <ButtonLink
                      variant="ghost"
                      size="sm"
                      href={resolvedHref}
                      icon={<IconArrowUr />}
                    >
                      {item.linkText}
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
