'use client';

import Link from 'next/link';
import { SERVICE_LIST, SITE_INFO } from '@/data/roofing';
import { useSite } from '@/components/providers/SiteContext';
import {
  IconMail,
  IconPhone,
  IconPin,
  SummitLogoMark,
} from '@/components/ui/SummitIcons';

const FOOTER_INDEX_LINKS = [
  { label: 'About & proof', href: '/about' },
  { label: 'Process & inspections', href: '/process' },
  { label: 'Services', href: '/services' },
  { label: 'Storm claims guide', href: '/storm-claims' },
  { label: 'Work & projects', href: '/projects' },
  { label: 'Materials & pricing', href: '/materials' },
  { label: 'Service areas', href: '/service-areas' },
  { label: 'Questions', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export default function SiteFooter() {
  const { openLegalSheet, openEstimateSheet } = useSite();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-word">
          <span className="wm" aria-hidden="true">
            {SITE_INFO.shortBrand}
          </span>
          <span className="wm-meta">
            The Roof Report · Sheet Set
            <br />
            Denver · Colorado Front Range
          </span>
        </div>

        <div className="footer-cols">
          <div>
            <Link
              className="brand-mark"
              href="/"
              aria-label="Summit Roofing Co. back to top"
              style={{ marginBottom: 16 }}
            >
              <SummitLogoMark inverse />
              <span className="logo-text">
                <strong style={{ color: 'var(--chalk-text)' }}>
                  {SITE_INFO.shortBrand}
                </strong>
                <small style={{ color: 'var(--chalk-muted)' }}>
                  {SITE_INFO.shortSub}
                </small>
              </span>
            </Link>
            <p style={{ color: 'var(--chalk-muted)', fontSize: '0.925rem', lineHeight: 1.6 }}>
              Residential and commercial roofing across Denver and the Front
              Range. Inspected thoroughly, specified precisely, documented
              completely.
            </p>
            <p
              style={{
                marginTop: 14,
                fontFamily: 'var(--fm)',
                fontSize: '0.75rem',
                color: 'var(--chalk-muted)',
                lineHeight: 1.55,
              }}
            >
              {SITE_INFO.demoNoticeFooter}
            </p>
          </div>

          <nav className="f-col" aria-label="Footer navigation">
            <h3>Sheet Index</h3>
            <ul>
              {FOOTER_INDEX_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="f-col">
            <h3>Service specs</h3>
            <ul>
              {SERVICE_LIST.map((svc) => (
                <li key={svc.key}>
                  <Link href={`/services/${svc.key}`}>{svc.title}</Link>
                </li>
              ))}
              <li>
                <Link
                  href="/free-estimate?intent=references"
                  onClick={(e) => {
                    if (window.location.pathname === '/') {
                      e.preventDefault();
                      openEstimateSheet({ intent: 'references' });
                    }
                  }}
                >
                  Request References
                </Link>
              </li>
            </ul>
          </div>

          <div className="f-col">
            <h3>Dispatch</h3>
            <ul className="f-contact">
              <li>
                <IconPin />
                <span>
                  {SITE_INFO.location}
                  <small>{SITE_INFO.streetNote}</small>
                </span>
              </li>
              <li>
                <IconPhone />
                <span>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                  <small>Demonstration dispatch line</small>
                </span>
              </li>
              <li>
                <IconMail />
                <span>
                  <a href={`mailto:${SITE_INFO.placeholderEmail}`}>
                    {SITE_INFO.placeholderEmail}
                  </a>
                  <small>Demonstration estimate inbox</small>
                </span>
              </li>
            </ul>
            <div className="index-storm" style={{ marginTop: 16 }}>
              <em>
                <i aria-hidden="true" />
                Storm line, 24/7
              </em>
              <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {SITE_INFO.name} All rights reserved.</span>
          <span className="fb-links">
            <button type="button" onClick={() => openLegalSheet('privacy')}>
              Privacy
            </button>
            <button type="button" onClick={() => openLegalSheet('terms')}>
              Terms
            </button>
            <button type="button" onClick={() => openLegalSheet('notice')}>
              Demo Notice
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
