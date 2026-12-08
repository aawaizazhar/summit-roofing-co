'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  INDEX_NAV_ITEMS,
  SERVICE_NAV_LIST,
  SITE_INFO,
} from '@/data/site-shell';
import {
  extractSamePageHash,
  resolveIndexNavTarget,
} from '@/lib/navigation';
import { useActiveSection, useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import { IconPhone, IconX, SummitLogoMark } from '@/components/ui/SummitIcons';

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
    toggleMenu,
    openEstimateSheet,
  } = useSite();
  const { activeSection, setActiveSection } = useActiveSection();

  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const indexBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLElement>(null);
  const restoreFocusRef = useRef(false);
  const openedViaKeyboardRef = useRef(false);

  const closeMenu = useCallback(
    (restoreFocus: boolean) => {
      restoreFocusRef.current = restoreFocus;
      setMenuOpen(false);
    },
    [setMenuOpen],
  );

  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      if (y <= 16) {
        setScrolled(false);
        if (pathname === '/') setActiveSection('top');
        return;
      }
      setScrolled(true);

      if (pathname === '/') {
        const vh = window.innerHeight;
        const doc = document.documentElement;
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
      if (!rafId) {
        rafId = requestAnimationFrame(updateActive);
      }
    };

    const routeChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (routeChanged || (window.scrollY || 0) > 16) {
      requestUpdate();
    }
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname, setActiveSection]);

  useEffect(() => {
    if (menuOpen) {
      if (openedViaKeyboardRef.current) {
        const timer = setTimeout(() => {
          const first =
            overlayRef.current?.querySelector<HTMLElement>('.index-link');
          first?.focus({ preventScroll: true });
        }, 60);
        return () => clearTimeout(timer);
      }
      return;
    }

    openedViaKeyboardRef.current = false;
    if (restoreFocusRef.current && indexBtnRef.current) {
      indexBtnRef.current.focus({ preventScroll: true });
    }
    restoreFocusRef.current = false;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu(true);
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
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  const handleToggleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      openedViaKeyboardRef.current = true;
    }
  };

  const handleToggleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // e.detail === 0 indicates keyboard activation
    openedViaKeyboardRef.current = e.detail === 0;
    restoreFocusRef.current = false;
    toggleMenu();
  };

  const handleEstimateClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      closeMenu(false);
      openEstimateSheet();
    } else {
      closeMenu(false);
    }
  };

  const handleIndexNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const hashId = extractSamePageHash(href, pathname);
    closeMenu(false);

    if (hashId) {
      const targetEl = document.getElementById(hashId);
      if (targetEl) {
        e.preventDefault();
        const reduceMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        const targetHash = `#${hashId}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', `${pathname}${targetHash}`);
        }
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            targetEl.scrollIntoView({
              behavior: reduceMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }, 30);
        });
      }
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${scrolled ? ' scrolled' : ''}`}
        id="siteHeader"
        onClick={(e) => {
          if (!menuOpen) return;
          const target = e.target as HTMLElement | null;
          if (target && !target.closest('a, button')) {
            closeMenu(false);
          }
        }}
      >
        <div className="header-inner">
          <Link
            className="brand-mark"
            href={pathname === '/' ? '#top' : '/'}
            aria-label="Summit Roofing Co. home"
            onClick={(e) => {
              if (menuOpen) {
                handleIndexNavigation(e, pathname === '/' ? '#top' : '/');
              } else {
                closeMenu(false);
              }
            }}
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
              aria-label={menuOpen ? 'Close site index' : 'Open site index'}
              onKeyDown={handleToggleKeyDown}
              onClick={handleToggleClick}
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
        inert={!menuOpen || undefined}
        aria-label="Site index"
        onClick={(e) => {
          const target = e.target as HTMLElement | null;
          if (
            target &&
            !target.closest('.index-nav, .index-side, .index-head-row')
          ) {
            closeMenu(false);
          }
        }}
      >
        <div className="index-inner">
          <div>
            <div className="index-head-row">
              <p className="index-sheet-head">
                Drawing Sheet Index · Denver &amp; Front Range
              </p>
              <button
                type="button"
                className="index-close-btn"
                aria-label="Close site index"
                tabIndex={menuOpen ? undefined : -1}
                onClick={() => closeMenu(true)}
              >
                <span>Close</span>
                <IconX />
              </button>
            </div>
            <div className="index-nav">
              {INDEX_NAV_ITEMS.map((item) => {
                const { href, tagLabel, isActive } = resolveIndexNavTarget(
                  item,
                  pathname,
                  activeSection,
                );

                return (
                  <Link
                    key={item.id}
                    className={`index-link${isActive ? ' active' : ''}`}
                    href={href}
                    tabIndex={menuOpen ? undefined : -1}
                    onClick={(e) => handleIndexNavigation(e, href)}
                  >
                    <em>S-{item.code}</em>
                    <span>{item.label}</span>
                    <small>{tagLabel}</small>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="index-side">
            <div>
              <h3>Service specification sheets</h3>
              <div className="index-svc">
                {SERVICE_NAV_LIST.map((svc) => (
                  <Link
                    key={svc.key}
                    href={`/services/${svc.key}`}
                    tabIndex={menuOpen ? undefined : -1}
                    onClick={() => closeMenu(false)}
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
              <a
                href={SITE_INFO.phoneHref}
                tabIndex={menuOpen ? undefined : -1}
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </div>

            <ButtonLink
              variant="primary"
              block
              href="/free-estimate"
              tabIndex={menuOpen ? undefined : -1}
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
