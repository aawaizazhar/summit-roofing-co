'use client';

import { usePathname } from 'next/navigation';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';

export default function CraftSection() {
  const pathname = usePathname();
  const { openEstimateSheet } = useSite();
  const anatomyHref = pathname === '/' ? '#anatomy' : '/process#anatomy';

  return (
    <section className="section" id="craft" aria-labelledby="craftTitle">
      <div className="container">
        <span className="sheet-tag" data-reveal="">
          <b>S-01</b> The company
        </span>
        <h2 id="craftTitle" className="sr-only">
          The company behind the line
        </h2>

        <p className="manifesto" data-reveal="">
          A roof is a system of small decisions,{' '}
          <span className="manifesto-inline-thumb">
            <GradedImage
              src="/images/roof-replacement-crew.jpg"
              width={480}
              height={293}
              sizes="114px"
              alt="Summit roofing crew fastening underlayment during a roof tear-off"
            />
          </span>{' '}
          each one made in writing,{' '}
          <span className="manifesto-inline-thumb">
            <GradedImage
              src="/images/birchwood-restored-roof.jpg"
              width={480}
              height={268}
              sizes="114px"
              alt="Completed residential architectural shingle roofline after final inspection"
            />
          </span>{' '}
          photographed before it disappears, and it all adds up to{' '}
          <span className="em-copper">one name.</span>
        </p>

        <div className="craft-ledger" data-reveal="">
          <p>
            <strong>Summit Roofing Co.</strong> · Denver, Colorado · Homes and
            commercial buildings
          </p>
          <ButtonLink variant="ghost" href={anatomyHref}>
            See roof assembly breakdown
          </ButtonLink>
        </div>

        <div className="craft-ledger" data-reveal="" style={{ marginTop: 18 }}>
          <p>
            Direct references for comparable residential, commercial, and storm
            scopes are arranged with verified past clients during estimating.
          </p>
          <ButtonLink
            variant="ghost"
            href="/free-estimate?intent=references"
            onClick={(e) => {
              e.preventDefault();
              openEstimateSheet({ intent: 'references' });
            }}
          >
            Request references
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
