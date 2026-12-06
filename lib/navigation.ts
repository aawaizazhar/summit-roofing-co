export const MOBILE_INDEX_MAX_WIDTH = 1120;

export interface IndexNavItemConfig {
  id: string;
  code: string;
  label: string;
  pageHref: string;
}

export interface ResolvedIndexNavTarget {
  href: string;
  isSectionOnCurrentPage: boolean;
  tagLabel: 'Section' | 'Sheet';
  isActive: boolean;
}

export function isCompactViewport(viewportWidth: number): boolean {
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) {
    return false;
  }
  return viewportWidth <= MOBILE_INDEX_MAX_WIDTH;
}

export function resolveIndexNavTarget(
  item: IndexNavItemConfig,
  pathname: string,
  activeSection: string,
): ResolvedIndexNavTarget {
  const isHome = pathname === '/';
  const hasHomeSection = item.id !== 'storm';
  const isSectionOnCurrentPage = isHome && hasHomeSection;
  const href = isSectionOnCurrentPage ? `#${item.id}` : item.pageHref;
  const basePath = item.pageHref.split('#')[0];
  const isActive = isHome
    ? activeSection === item.id
    : Boolean(basePath) && pathname.startsWith(basePath);

  return {
    href,
    isSectionOnCurrentPage,
    tagLabel: isSectionOnCurrentPage ? 'Section' : 'Sheet',
    isActive,
  };
}

export function extractSamePageHash(
  href: string,
  pathname: string,
): string | null {
  if (!href) return null;
  if (href.startsWith('#') && href.length > 1) {
    return href.slice(1);
  }
  const hashIndex = href.indexOf('#');
  if (hashIndex === -1) return null;
  const targetPath = href.slice(0, hashIndex) || '/';
  const normalizedCurrent = pathname || '/';
  if (targetPath === normalizedCurrent) {
    const id = href.slice(hashIndex + 1);
    return id || null;
  }
  return null;
}
