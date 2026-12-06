'use client';

import { usePathname, useRouter } from 'next/navigation';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PROJECTS, SERVICES } from '@/data/roofing';
import { MOBILE_INDEX_MAX_WIDTH } from '@/lib/navigation';
import { isElementInRevealRange } from '@/lib/reveal';
import { parseHashRoute } from '@/lib/validation';
import type {
  LegalKind,
  ModalRouteState,
  ProjectFilter,
  ServiceSlug,
} from '@/types/roofing';

interface SiteContextValue {
  toastMessage: string | null;
  showToast: (msg: string) => void;
  modal: ModalRouteState | null;
  openServiceSheet: (key: ServiceSlug) => void;
  openProjectSheet: (key: string) => void;
  openEstimateSheet: (params?: Record<string, string>) => void;
  openSampleReport: () => void;
  openLegalSheet: (kind: LegalKind) => void;
  closeModal: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  workFilter: ProjectFilter;
  setWorkFilter: (filter: ProjectFilter) => void;
  activeSection: string;
  setActiveSection: (id: string) => void;
  navigateToRelatedWork: (filter: ProjectFilter) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalRouteState | null>(null);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [workFilter, setWorkFilter] = useState<ProjectFilter>('all');
  const [activeSection, setActiveSection] = useState('top');

  const menuOpen = menuOpenPath === pathname;

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockCountRef = useRef(0);
  const menuLockedRef = useRef(false);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    if (lockCountRef.current === 1) {
      const sw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--sbw', `${sw}px`);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${sw}px`;
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (lockCountRef.current > 0) {
      lockCountRef.current -= 1;
      if (lockCountRef.current === 0) {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        document.documentElement.style.setProperty('--sbw', '0px');
      }
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const setMenuOpen = useCallback(
    (open: boolean) => {
      setMenuOpenPath(open ? pathname : null);
    },
    [pathname],
  );

  const toggleMenu = useCallback(() => {
    setMenuOpenPath((prev) => (prev === pathname ? null : pathname));
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(`(min-width: ${MOBILE_INDEX_MAX_WIDTH + 1}px)`);
    const handleMediaChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setMenuOpenPath(null);
      }
    };
    handleMediaChange(mq);
    mq.addEventListener('change', handleMediaChange);
    return () => mq.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    if (menuOpen && !menuLockedRef.current) {
      menuLockedRef.current = true;
      lockScroll();
      document.body.classList.add('has-menu');
    } else if (!menuOpen && menuLockedRef.current) {
      menuLockedRef.current = false;
      unlockScroll();
      document.body.classList.remove('has-menu');
    }
  }, [menuOpen, lockScroll, unlockScroll]);

  const openModalState = useCallback(
    (next: ModalRouteState) => {
      setMenuOpen(false);
      setModal((prev) => {
        if (!prev) {
          lockScroll();
          document.body.classList.add('has-dialog');
        }
        return next;
      });
    },
    [lockScroll, setMenuOpen],
  );

  const closeModal = useCallback(() => {
    setModal((prev) => {
      if (prev) {
        unlockScroll();
        document.body.classList.remove('has-dialog');
      }
      return null;
    });
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      );
    }
  }, [unlockScroll]);

  const openServiceSheet = useCallback(
    (key: ServiceSlug) => {
      if (!(key in SERVICES)) return;
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#/service/${key}`);
      }
      openModalState({ type: 'service', key });
    },
    [openModalState],
  );

  const openProjectSheet = useCallback(
    (key: string) => {
      if (!PROJECTS.some((p) => p.key === key)) return;
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#/project/${key}`);
      }
      openModalState({ type: 'project', key });
    },
    [openModalState],
  );

  const openEstimateSheet = useCallback(
    (params: Record<string, string> = {}) => {
      const qs = new URLSearchParams(params).toString();
      if (typeof window !== 'undefined') {
        window.history.replaceState(
          null,
          '',
          `#/estimate${qs ? `?${qs}` : ''}`,
        );
      }
      openModalState({ type: 'estimate', params });
    },
    [openModalState],
  );

  const openSampleReport = useCallback(() => {
    openModalState({ type: 'sample' });
  }, [openModalState]);

  const openLegalSheet = useCallback(
    (kind: LegalKind) => {
      openModalState({ type: 'legal', key: kind });
    },
    [openModalState],
  );

  const navigateToRelatedWork = useCallback(
    (filter: ProjectFilter) => {
      closeModal();
      setWorkFilter(filter);
      if (pathname === '/') {
        setTimeout(() => {
          const el = document.getElementById('work');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        router.push(`/projects${filter !== 'all' ? `?filter=${filter}` : ''}`);
      }
    },
    [closeModal, pathname, router],
  );

  // Hash routing support for #/service/..., #/project/..., #/estimate?...
  useEffect(() => {
    const handleHash = () => {
      const parsed = parseHashRoute(window.location.hash);
      if (parsed) {
        openModalState(parsed);
      } else if (window.location.hash === '' || !window.location.hash.startsWith('#/')) {
        setModal((prev) => {
          if (prev && prev.type !== 'legal' && prev.type !== 'sample') {
            unlockScroll();
            document.body.classList.remove('has-dialog');
            return null;
          }
          return prev;
        });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [openModalState, unlockScroll]);

  // Global scroll accent observer across route transitions (content remains visible by default)
  useEffect(() => {
    document.documentElement.classList.add('js-enabled');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const staggerParents = Array.from(
      document.querySelectorAll('[data-stagger]'),
    );
    staggerParents.forEach((parent) => {
      const kids = Array.from(parent.querySelectorAll<HTMLElement>('[data-reveal]'));
      kids.forEach((el, i) => {
        el.style.setProperty('--rd', `${Math.min(i * 60, 320)}ms`);
      });
    });

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      revealEls.forEach((el) => {
        if (!el.classList.contains('revealed')) {
          const rect = el.getBoundingClientRect();
          if (isElementInRevealRange(rect.top, vh, 140)) {
            el.classList.add('revealed');
          }
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '140px 0px 140px 0px' },
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains('revealed')) {
        io.observe(el);
      }
    });

    const rafId = window.requestAnimationFrame(revealVisible);
    // Capture-phase listener catches nested scroll containers inside embedded preview frames
    window.addEventListener('scroll', revealVisible, { passive: true, capture: true });
    window.addEventListener('resize', revealVisible, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', revealVisible, { capture: true });
      window.removeEventListener('resize', revealVisible);
    };
  }, [pathname]);

  return (
    <SiteContext.Provider
      value={{
        toastMessage,
        showToast,
        modal,
        openServiceSheet,
        openProjectSheet,
        openEstimateSheet,
        openSampleReport,
        openLegalSheet,
        closeModal,
        menuOpen,
        setMenuOpen,
        toggleMenu,
        workFilter,
        setWorkFilter,
        activeSection,
        setActiveSection,
        navigateToRelatedWork,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
