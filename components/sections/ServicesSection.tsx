'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { SERVICE_LIST, SERVICES, SITE_INFO } from '@/data/roofing';
import type { ServiceItem } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr, IconPhone } from '@/components/ui/SummitIcons';

export default function ServicesSection({
  directLinks = false,
}: {
  directLinks?: boolean;
}) {
  const { openServiceSheet } = useSite();
  const regularServices = SERVICE_LIST.filter((s) => s.key !== 'storm');
  const storm = SERVICES.storm;
  const [hoveredService, setHoveredService] = useState<ServiceItem>(
    regularServices[0],
  );

  return (
    <section className="section" id="services" aria-labelledby="svcTitle">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-04</b> Services index
            </span>
            <h2 id="svcTitle" data-reveal="">
              Six ways we take responsibility.
            </h2>
          </div>
          <p className="section-note" data-reveal="">
            Typographic index sheet. Select any line item to open its written
            scope, documentation list, and material options.
          </p>
        </div>

        <div className="services-index-layout">
          <div className="svc-list">
            {regularServices.map((svc) => {
              const isActive = hoveredService.key === svc.key;
              return (
                <Link
                  key={svc.key}
                  href={`/services/${svc.key}`}
                  className={`svc-row${isActive ? ' active' : ''}`}
                  onMouseEnter={() => setHoveredService(svc)}
                  onFocus={() => setHoveredService(svc)}
                  onClick={
                    directLinks
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                          openServiceSheet(svc.key);
                        }
                  }
                >
                  <span className="svc-code">{svc.code}</span>
                  <div>
                    <h3>{svc.title}</h3>
                    <p>{svc.shortDesc}</p>
                  </div>
                  <span className="svc-action-tag">
                    Open sheet <IconArrowUr />
                  </span>
                </Link>
              );
            })}
          </div>

          <aside className="svc-preview-card" aria-live="polite">
            <div className="svc-preview-media">
              {/* Replace with verified client project photograph for selected roofing scope */}
              <GradedImage
                src={hoveredService.img}
                width={hoveredService.width}
                height={hoveredService.height}
                sizes="420px"
                alt={hoveredService.alt}
              />
            </div>
            <div className="svc-preview-meta">
              <span className="sheet-tag">
                <b>{hoveredService.code}</b> Specification preview
              </span>
              <h3 style={{ marginTop: 4 }}>{hoveredService.title}</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                {hoveredService.desc}
              </p>
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 10,
                  borderTop: '1px solid var(--rule)',
                  display: 'grid',
                  gap: 4,
                }}
              >
                <span>
                  <strong>Timeline:</strong> {hoveredService.timeline}
                </span>
                <span>
                  <strong>Systems:</strong> {hoveredService.materials}
                </span>
              </div>
            </div>
          </aside>
        </div>

        <div className="svc-storm-callout" data-reveal="">
          <div>
            <span className="storm-flag">
              <i aria-hidden="true" />
              24/7 storm dispatch · {storm.code}
            </span>
            <h3 style={{ color: 'var(--chalk-text)', fontSize: '1.85rem' }}>
              {storm.title}
            </h3>
            <p style={{ color: 'var(--chalk-muted)', marginTop: 10 }}>
              {storm.shortDesc}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px 20px',
                alignItems: 'center',
                marginTop: 22,
              }}
            >
              <ButtonLink
                variant="phone"
                inverse
                size="sm"
                href={SITE_INFO.phoneHref}
                icon={<IconPhone />}
              >
                Call {SITE_INFO.phoneDisplay}
              </ButtonLink>
              <ButtonLink
                variant="ghost"
                inverse
                href={`/services/${storm.key}`}
                onClick={
                  directLinks
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        openServiceSheet(storm.key);
                      }
                }
              >
                Open storm scope sheet
              </ButtonLink>
            </div>
          </div>

          <div>
            <span
              className="sheet-tag"
              style={{ color: 'var(--chalk-muted)', marginBottom: 12 }}
            >
              <b>PROTOCOL</b> Adjuster-ready claim handling
            </span>
            <ol
              className="storm-steps"
              aria-label="How insurance claims work with us"
            >
              <li>
                <b>01</b>
                <span>
                  We document hail and wind damage with dated photography and
                  slope-by-slope mapping.
                </span>
              </li>
              <li>
                <b>02</b>
                <span>
                  We meet your adjuster on site and walk the line-item scope
                  together.
                </span>
              </li>
              <li>
                <b>03</b>
                <span>
                  We manage the rebuild through final magnet sweep, sign-off, and
                  written warranty packet.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
