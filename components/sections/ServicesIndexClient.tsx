'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import type { ServiceSlug } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr } from '@/components/ui/SummitIcons';

export interface ServiceIndexPreviewItem {
  key: ServiceSlug;
  code: string;
  title: string;
  shortDesc: string;
  desc: string;
  timeline: string;
  materials: string;
  img: string;
  width: number;
  height: number;
  alt: string;
}

export default function ServicesIndexClient({
  services,
  directLinks = false,
}: {
  services: ServiceIndexPreviewItem[];
  directLinks?: boolean;
}) {
  const { openServiceSheet } = useSite();
  const [hoveredService, setHoveredService] = useState<ServiceIndexPreviewItem>(
    services[0],
  );

  return (
    <div className="services-index-layout">
      <div className="svc-list">
        {services.map((svc) => {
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
  );
}
