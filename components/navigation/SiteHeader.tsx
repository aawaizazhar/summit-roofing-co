'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import {
  INDEX_NAV_ITEMS,
  SERVICE_LIST,
  SITE_INFO,
} from '@/data/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import { IconPhone, SummitLogoMark } from '@/components/ui/SummitIcons';

const TOP_LINKS = [
  { id: 'services', label: 'Services', pageHref: '/services', homeHash: '/#services' },
  { id: 'process', label: 'Process', pageHref: '/process', homeHash: '/#process' },
  { id: 'work', label: 'Work', pageHref: '/projects', homeHash: '/#work' },
  { id: 'materials', label: 'Materials', pageHref: '/materials', homeHash: '/#materials' },
  { id: 'about', label: 'About', pageHref: '/about', homeHash: '/#craft' },
];

const SPY_IDS = [
  'craft',
  'proof',
  'anatomy',
  'services',
  'work',
  'process',
  'materials',
  'pricing',
  'areas',
  'faq',
  'cta',
  'contact',
];

export default function SiteHeader() {
  const pathname = usePathname();
  const {
    menuOpen,
    setMenuOpen,
    openEstimateSheet,
    activeSection,
    setActiveSection,
  } = useSite();

  const [scrolled, setScrolled] = useState(false);
  const indexBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let ticking = false;
    const updateActive = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      setScrolled(y > 16);

      if (pathname === '/') {
        let current = 'top';
        const pos = y + 150;
        for (const id of SPY_IDS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top + y <= pos) {
            current = id;
          }
        }
        if (y + vh >= doc.scrollHeight - 8) current = 'contact';
        setActiveSection(current);
      }
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [pathname, setActiveSection]);

  useEffect(() => {
    if (menuOpen) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = setTimeout(() => {
        const first =
          overlayRef.current?.querySelector<HTMLElement>('.index-link');
        first?.focus();
      }, 220);
      return () => clearTimeout(timer);
    }
    if (lastFocusRef.current && document.contains(lastFocusRef.current)) {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key === 'Tab' && overlayRef.current) {
        const links = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href],button:not([disabled])',
          ),
        ).filter((el) => el.offsetParent !== null);
        const all = indexBtnRef.current
          ? [indexBtnRef.current, ...links]
          : links;
        if (!all.length) return;
        const first = all[0];
        const last = all[all.length - 1];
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
  }, [menuOpen, setMenuOpen]);

  const handleEstimateClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      setMenuOpen(false);
      openEstimateSheet();
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`site-header${scrolled ? ' scrolled' : ''}`}
        id="siteHeader"
      >
        <div className="header-inner">
          <Link
            className="brand-mark"
            href={pathname === '/' ? '#top' : '/'}
            aria-label="Summit Roofing Co. home"
            onClick={() => setMenuOpen(false)}
          >
            <SummitLogoMark />
            <span className="logo-text">
              <strong>{SITE_INFO.shortBrand}</strong>
              <small>{SITE_INFO.shortSub}</small>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            {TOP_LINKS.map((item) => {
              const isHome = pathname === '/';
              const href = isHome ? item.homeHash : item.pageHref;
              const isCurrent = isHome
                ? activeSection === (item.id === 'about' ? 'craft' : item.id) ||
                  (item.id === 'about' && activeSection === 'proof') ||
                  (item.id === 'materials' && activeSection === 'pricing')
                : pathname.startsWith(item.pageHref);
              return (
                <Link
                  key={item.id}
                  href={href}
                  className={`hnav-link${isCurrent ? ' active' : ''}`}
                  aria-current={!isHome && isCurrent ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <ButtonLink
              variant="phone"
              size="sm"
              href={SITE_INFO.phoneHref}
              icon={<IconPhone />}
            >
              {SITE_INFO.phoneDisplay}
            </ButtonLink>

            <button
              ref={indexBtnRef}
              type="button"
              className="index-toggle"
              id="indexBtn"
              aria-expanded={menuOpen}
              aria-controls="indexOverlay"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="index-gable" aria-hidden="true" />
              Index
            </button>

            <ButtonLink
              variant="primary"
              size="sm"
              href="/free-estimate"
              onClick={handleEstimateClick}
            >
              Request a Free Estimate
            </ButtonLink>
          </div>
        </div>
      </header>

      <nav
        ref={overlayRef}
        className={`index-overlay${menuOpen ? ' open' : ''}`}
        id="indexOverlay"
        aria-hidden={!menuOpen}
        aria-label="Site index"
      >
        <div className="index-inner">
          <div>
            <p className="index-sheet-head">Drawing Sheet Index · Denver &amp; Front Range</p>
            <div className="index-nav">
              {INDEX_NAV_ITEMS.map((item) => {
                const isHome = pathname === '/';
                const hasHomeSection = item.id !== 'storm';
                const href = isHome && hasHomeSection ? `#${item.id}` : item.pageHref;
                const basePath = item.pageHref.split('#')[0];
                const isActive = isHome
                  ? activeSection === item.id
                  : Boolean(basePath) && pathname.startsWith(basePath);

                return (
                  <Link
                    key={item.id}
                    className={`index-link${isActive ? ' active' : ''}`}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                  >
                    <em>S-{item.code}</em>
                    <span>{item.label}</span>
                    <small>{isHome && hasHomeSection ? 'Section' : 'Sheet'}</small>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="index-side">
            <div>
              <h3>Service specification sheets</h3>
              <div className="index-svc">
                {SERVICE_LIST.map((svc) => (
                  <Link
                    key={svc.key}
                    href={`/services/${svc.key}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {svc.title} <span>{svc.code}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="index-storm">
              <em>
                <i aria-hidden="true" />
                Storm line, 24/7
              </em>
              <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
            </div>

            <ButtonLink
              variant="primary"
              block
              href="/free-estimate"
              onClick={handleEstimateClick}
            >
              Request a Free Estimate
            </ButtonLink>

            <p className="index-meta">
              {SITE_INFO.location}.
              <br />
              Demonstration dispatch details for preview.
            </p>
          </div>
        </div>
      </nav>
    </>
  );
}
