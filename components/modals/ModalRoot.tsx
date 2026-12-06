'use client';

import React, { useEffect, useRef } from 'react';
import {
  PROJECTS,
  SAMPLE_REPORT_META,
  SAMPLE_REPORT_PHOTOS,
  SAMPLE_REPORT_ROWS,
  SERVICES,
  SITE_INFO,
} from '@/data/roofing';
import { padZero } from '@/lib/validation';
import type { LegalKind, ServiceSlug } from '@/types/roofing';
import dynamic from 'next/dynamic';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import { IconDoc, IconPhone, IconX } from '@/components/ui/SummitIcons';

const EstimateFlow = dynamic(() => import('@/components/forms/EstimateFlow'), {
  loading: () => (
    <div className="py-16 text-center font-mono text-xs uppercase tracking-widest text-zinc-500">
      Loading estimate calculation module...
    </div>
  ),
  ssr: false,
});

export default function ModalRoot() {
  const {
    modal,
    closeModal,
    openProjectSheet,
    openEstimateSheet,
    navigateToRelatedWork,
    showToast,
  } = useSite();

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (modal) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      setTimeout(() => {
        const autofocus = panelRef.current?.querySelector<HTMLElement>(
          '[data-autofocus]',
        );
        if (autofocus) autofocus.focus();
      }, 60);
    } else if (lastFocusRef.current && document.contains(lastFocusRef.current)) {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal, closeModal]);

  if (!modal) return null;

  let width = 680;
  let ariaLabel = 'Dialog';

  if (modal.type === 'service') {
    width = 760;
    ariaLabel = SERVICES[modal.key as ServiceSlug]?.title ?? 'Service sheet';
  } else if (modal.type === 'project') {
    width = 860;
    const p = PROJECTS.find((item) => item.key === modal.key);
    ariaLabel = p?.title ?? 'Project sheet';
  } else if (modal.type === 'sample') {
    width = 760;
    ariaLabel = 'Sample inspection report';
  } else if (modal.type === 'legal') {
    width = 560;
    ariaLabel = 'Demonstration and legal notice';
  } else if (modal.type === 'estimate') {
    width = 680;
    ariaLabel = 'Request a free estimate';
  }

  return (
    <div className="modal-root" aria-hidden="false">
      <div className="modal-backdrop" onClick={closeModal} />
      <div className="modal-wrap">
        <div
          ref={panelRef}
          className="modal-panel"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          style={{ '--mw': `${width}px` } as React.CSSProperties}
        >
          <button
            type="button"
            className="modal-close"
            aria-label="Close dialog"
            onClick={closeModal}
          >
            <IconX />
          </button>
          <div ref={scrollRef} className="modal-scroll">
            {modal.type === 'service' && modal.key ? (
              <ServiceModalContent
                serviceKey={modal.key as ServiceSlug}
                onEstimate={(params) => openEstimateSheet(params)}
                onRelated={(filter) => navigateToRelatedWork(filter)}
                onClose={closeModal}
              />
            ) : null}

            {modal.type === 'project' && modal.key ? (
              <ProjectModalContent
                projectKey={modal.key}
                onSwitchProject={(key) => openProjectSheet(key)}
                onEstimate={(params) => openEstimateSheet(params)}
                onClose={closeModal}
              />
            ) : null}

            {modal.type === 'sample' ? (
              <SampleReportModalContent
                onDownloadDemo={() =>
                  showToast(
                    'Sample demonstration inspection report PDF download is disabled in this preview.',
                  )
                }
                onEstimate={() => openEstimateSheet({ intent: 'inspection' })}
              />
            ) : null}

            {modal.type === 'legal' ? (
              <LegalModalContent
                kind={(modal.key as LegalKind) || 'notice'}
                onClose={closeModal}
              />
            ) : null}

            {modal.type === 'estimate' ? (
              <EstimateFlow
                key={JSON.stringify(modal.params || {})}
                initialParams={modal.params || {}}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceModalContent({
  serviceKey,
  onEstimate,
  onRelated,
  onClose,
}: {
  serviceKey: ServiceSlug;
  onEstimate: (params: Record<string, string>) => void;
  onRelated: (filter: 'all' | 'residential' | 'commercial' | 'restoration') => void;
  onClose: () => void;
}) {
  const s = SERVICES[serviceKey];
  if (!s) return null;

  return (
    <>
      <div className="m-media">
        <GradedImage
          src={s.img}
          alt={s.alt}
          fill
          sizes="(max-width: 760px) 100vw, 760px"
        />
        <div className="m-media-text">
          <p className="mono">Service sheet {s.code}</p>
          <h2 id="modalTitle" tabIndex={-1} data-autofocus>
            {s.title}
          </h2>
        </div>
      </div>
      <div className="m-body">
        <p>{s.desc}</p>
        <p className="m-sub">What is included</p>
        <ul className="m-includes">
          {s.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="m-sub">Details</p>
        <dl className="m-specs">
          <div>
            <dt>Typical timeline</dt>
            <dd>{s.timeline}</dd>
          </div>
          <div>
            <dt>Material systems</dt>
            <dd>{s.materials}</dd>
          </div>
        </dl>

        {serviceKey === 'storm' ? (
          <>
            <p className="m-sub">How insurance claims work with us</p>
            <ol
              className="storm-steps"
              style={{ borderTop: 0, paddingTop: 0, color: 'var(--ink-muted)' }}
            >
              <li style={{ color: 'var(--ink-muted)' }}>
                <b>1</b>
                <span>
                  We document the damage with dated photos and hail mapping.
                </span>
              </li>
              <li style={{ color: 'var(--ink-muted)' }}>
                <b>2</b>
                <span>
                  We meet your adjuster on site and walk the scope together.
                </span>
              </li>
              <li style={{ color: 'var(--ink-muted)' }}>
                <b>3</b>
                <span>
                  We manage the rebuild to final sign-off and deliver the
                  warranty packet.
                </span>
              </li>
            </ol>
            <div className="m-actions">
              <ButtonLink
                variant="phone"
                size="sm"
                href={SITE_INFO.phoneHref}
                icon={<IconPhone />}
              >
                Call the 24/7 storm line
              </ButtonLink>
            </div>
          </>
        ) : null}

        <div className="m-actions">
          <Button
            variant="primary"
            onClick={() =>
              onEstimate({
                service: s.key,
                ...(s.key === 'storm' ? { intent: 'storm' } : {}),
              })
            }
          >
            Request a Free Estimate
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onRelated(s.filter)}
          >
            Related work
          </Button>
          <ButtonLink
            variant="ghost"
            size="sm"
            href={`/services/${s.key}`}
            onClick={onClose}
          >
            Full page
          </ButtonLink>
        </div>
        <p className="m-note">
          Scope and warranty terms are confirmed per project in your written
          proposal.
        </p>
      </div>
    </>
  );
}

function ProjectModalContent({
  projectKey,
  onSwitchProject,
  onEstimate,
  onClose,
}: {
  projectKey: string;
  onSwitchProject: (key: string) => void;
  onEstimate: (params: Record<string, string>) => void;
  onClose: () => void;
}) {
  const index = PROJECTS.findIndex((p) => p.key === projectKey);
  if (index < 0) return null;
  const p = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <div className="m-media">
        <GradedImage
          src={p.img}
          alt={p.alt}
          fill
          sizes="(max-width: 860px) 100vw, 860px"
        />
        <div className="m-media-text">
          <p className="mono">
            {p.code} · {p.cat} · {p.loc}
          </p>
          <h2 id="modalTitle" tabIndex={-1} data-autofocus>
            {p.title}
          </h2>
        </div>
      </div>
      <div className="m-body">
        <p>{p.story}</p>
        <p className="m-sub">Before and after</p>
        <div className="ba-grid">
          <figure className="ba-card">
            <div className="ba-media">
              <GradedImage
                src={p.beforeImg}
                alt={p.beforeAlt}
                fill
                sizes="(max-width: 720px) 100vw, 400px"
              />
              <span className="ba-badge">Before</span>
            </div>
            <figcaption className="ba-cap">{p.beforeCaption}</figcaption>
          </figure>
          <figure className="ba-card">
            <div className="ba-media">
              <GradedImage
                src={p.img}
                alt={p.alt}
                fill
                sizes="(max-width: 720px) 100vw, 400px"
              />
              <span className="ba-badge after">After</span>
            </div>
            <figcaption className="ba-cap">{p.afterCaption}</figcaption>
          </figure>
        </div>
        <p className="m-sub">Project specifications</p>
        <dl className="m-specs">
          <div>
            <dt>Scope</dt>
            <dd>{p.scope}</dd>
          </div>
          <div>
            <dt>Materials</dt>
            <dd>{p.materials}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{p.timeline}</dd>
          </div>
          <div>
            <dt>Cost range</dt>
            <dd className="mono-num">{p.cost}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{p.loc}</dd>
          </div>
        </dl>
        <p className="m-sub">Documents delivered</p>
        <div className="doc-list">
          {p.docs.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="m-actions">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onSwitchProject(prevProject.key)}
          >
            Prev
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onSwitchProject(nextProject.key)}
          >
            Next
          </Button>
          <span style={{ fontFamily: 'var(--fm)', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            {padZero(index + 1)} / {padZero(PROJECTS.length)}
          </span>
          <span style={{ flex: 1 }} />
          <ButtonLink
            variant="ghost"
            size="sm"
            href={`/projects/${p.key}`}
            onClick={onClose}
          >
            Full sheet
          </ButtonLink>
          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              onEstimate({ service: p.service, type: p.catKey })
            }
          >
            Request a Free Estimate
          </Button>
        </div>
        <p className="m-note">
          Demonstration project sheet. Costs, timelines, and case details
          represent illustrative Front Range benchmarks.
        </p>
      </div>
    </>
  );
}

function SampleReportModalContent({
  onDownloadDemo,
  onEstimate,
}: {
  onDownloadDemo: () => void;
  onEstimate: () => void;
}) {
  return (
    <div className="m-body">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 12,
          paddingBottom: 14,
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <h2 id="modalTitle" tabIndex={-1} data-autofocus>
          Sample inspection report
        </h2>
        <div style={{ fontFamily: 'var(--fm)', fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
          {SITE_INFO.name} · {SAMPLE_REPORT_META.property} ·{' '}
          {SAMPLE_REPORT_META.date} · Inspector: {SAMPLE_REPORT_META.inspector}
        </div>
      </div>

      <div
        style={{
          border: '1px solid var(--rule-strong)',
          background: 'var(--chalk)',
          padding: 16,
        }}
        aria-label="Schematic roof inspection diagram"
      >
        <svg
          viewBox="0 0 420 160"
          role="img"
          aria-label="Schematic roof diagram"
          style={{ width: '100%', height: 'auto' }}
        >
          <path
            d="M20 140 L210 20 L400 140"
            fill="none"
            stroke="#13171A"
            strokeWidth="2"
          />
          <path d="M20 140 H400" fill="none" stroke="#13171A" strokeWidth="1.5" />
          <path d="M210 20 L210 8" fill="none" stroke="#C5391B" strokeWidth="2.5" />
          <path d="M300 80 L330 80 L330 100" fill="none" stroke="#C5391B" strokeWidth="2.5" />
          <text x="215" y="14" fontSize="11" fill="#C5391B" fontFamily="monospace">
            Ridge
          </text>
          <text x="335" y="95" fontSize="11" fill="#C5391B" fontFamily="monospace">
            Flashing
          </text>
          <text x="40" y="130" fontSize="11" fill="#4B5359" fontFamily="monospace">
            Eave
          </text>
        </svg>
      </div>

      <p className="m-sub">Findings</p>
      <div className="checklist">
        {SAMPLE_REPORT_ROWS.map((row) => {
          const cls =
            row.status === 'Good'
              ? 'good'
              : row.status === 'Monitor'
                ? 'monitor'
                : 'repair';
          return (
            <div className="row" key={row.label}>
              <span>{row.label}</span>
              <span className={`status ${cls}`}>{row.status}</span>
            </div>
          );
        })}
      </div>

      <p className="m-sub">Photo documentation</p>
      <div className="report-photos">
        {SAMPLE_REPORT_PHOTOS.map((photo) => {
          const statusCls =
            photo.status === 'Good'
              ? 'good'
              : photo.status === 'Monitor'
                ? 'monitor'
                : 'repair';
          return (
            <figure className="report-photo-card" key={photo.code}>
              <div className="report-photo-media">
                <GradedImage
                  src={photo.img}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 720px) 100vw, 340px"
                />
              </div>
              <figcaption className="report-photo-cap">
                <div className="report-photo-head">
                  <span>{photo.code}</span>
                  <span className={`status ${statusCls}`}>{photo.status}</span>
                </div>
                <p>{photo.label}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="m-actions">
        <Button
          variant="secondary"
          size="sm"
          icon={<IconDoc />}
          onClick={onDownloadDemo}
        >
          Download sample (PDF)
        </Button>
        <Button variant="primary" size="sm" onClick={onEstimate}>
          Request a Free Estimate
        </Button>
      </div>
      <p className="m-note">{SAMPLE_REPORT_META.summaryNote}</p>
    </div>
  );
}

function LegalModalContent({
  kind,
  onClose,
}: {
  kind: LegalKind;
  onClose: () => void;
}) {
  const titles: Record<LegalKind, string> = {
    privacy: 'Privacy notice',
    terms: 'Terms of use',
    notice: 'Demonstration notice',
  };

  return (
    <div className="m-body" style={{ paddingTop: 34 }}>
      <span className="sheet-tag">
        <b>DISCLOSURE</b> {SITE_INFO.name}
      </span>
      <h2 id="modalTitle" tabIndex={-1} data-autofocus>
        {titles[kind]}
      </h2>
      <p style={{ color: 'var(--ink-muted)' }}>
        This website is an interactive demonstration showcase for{' '}
        {SITE_INFO.name}. Licensing numbers, insurance limits, ratings, client
        notes, team biographies, and project costs represent illustrative
        Front Range benchmarks rather than independently verified business
        claims.
      </p>
      <p style={{ color: 'var(--ink-muted)' }}>
        The estimate intake forms validate inputs locally in your browser and
        prepare an email draft or clipboard summary so you can review every
        field before sending. No cookies, third-party ad trackers, or external
        form submissions are active in this preview.
      </p>
      <p style={{ color: 'var(--ink-muted)' }}>
        In live deployment, this notice links to counsel-reviewed{' '}
        {kind === 'terms' ? 'terms of service' : 'privacy terms'} alongside
        active contractor registration filings.
      </p>
      <div className="m-actions">
        <Button variant="secondary" onClick={onClose}>
          Understood
        </Button>
      </div>
    </div>
  );
}
