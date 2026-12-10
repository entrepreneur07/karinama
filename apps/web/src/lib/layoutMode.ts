export function isProductRoute(pathname: string) {
  return pathname === '/objects' || pathname.startsWith('/objects/');
}

export function isCategoryRoute(pathname: string) {
  return (
    pathname === '/kitchen' || pathname === '/dining' || pathname === '/home-decors'
  );
}

const HERO_OVERLAY_ROUTES = new Set([
  '/craft-process',
  '/blogs',
  '/connect',
  '/trade',
]);

/** Routes with a full-bleed top hero (nav floats over the photo, like home) */
export function isHeroHeaderRoute(pathname: string) {
  if (isCategoryRoute(pathname) || pathname === '/objects' || pathname === '/artists') {
    return true;
  }
  if (pathname.startsWith('/about/')) return true;
  return HERO_OVERLAY_ROUTES.has(pathname);
}

export function isOverlayHeaderRoute(pathname: string) {
  return isHeroHeaderRoute(pathname);
}

export function overlayToneForPath(pathname: string): 'light' | 'muted' {
  return isHeroHeaderRoute(pathname) ? 'light' : 'muted';
}

const POTTER_FOOTER_BG = '/backgrounds/artist-wheel.jpg';

export function immersiveFooterBackground(pathname: string): string | undefined {
  if (isProductRoute(pathname) || isCategoryRoute(pathname)) return POTTER_FOOTER_BG;
  return undefined;
}