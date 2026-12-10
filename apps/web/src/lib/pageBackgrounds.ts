export const IMAGE_CREDITS: Record<string, string> = {
  '/backgrounds/kitchen-copper.jpg': 'Photo: Colin Watts / Unsplash',
  '/backgrounds/craft-hands.jpg': 'Photo: Amrit Das / Unsplash',
  '/backgrounds/decor-bazaar.jpg': 'Photo: Felis Amafeles / Unsplash',
  '/backgrounds/artist-wheel.jpg': 'Photo: Rahim Saikat / Unsplash',
  '/hero/hero-01.jpg': 'Karinama atelier set',
};

export const PAGE_BACKGROUNDS = {
  kitchen: '/backgrounds/kitchen-copper.jpg',
  dining: '/backgrounds/craft-hands.jpg',
  decor: '/backgrounds/decor-bazaar.jpg',
  artists: '/backgrounds/artist-wheel.jpg',
  craft: '/backgrounds/artist-wheel.jpg',
  catalog: '/backgrounds/decor-bazaar.jpg',
  journal: '/backgrounds/craft-hands.jpg',
} as const;

/** Pick a faded backdrop by route — home (`/`) uses its own layout. */
export function backgroundForPath(pathname: string): string {
  if (pathname.startsWith('/kitchen')) return PAGE_BACKGROUNDS.kitchen;
  if (pathname.startsWith('/dining')) return PAGE_BACKGROUNDS.dining;
  if (pathname.startsWith('/home-decors')) return PAGE_BACKGROUNDS.decor;
  if (pathname.startsWith('/artists')) return PAGE_BACKGROUNDS.artists;
  if (pathname.startsWith('/craft-process')) return PAGE_BACKGROUNDS.craft;
  if (pathname.startsWith('/objects')) return PAGE_BACKGROUNDS.catalog;
  if (pathname.startsWith('/blogs')) return PAGE_BACKGROUNDS.journal;
  if (pathname.startsWith('/connect') || pathname.startsWith('/trade')) {
    return PAGE_BACKGROUNDS.journal;
  }
  if (pathname.startsWith('/admin')) return PAGE_BACKGROUNDS.craft;
  return PAGE_BACKGROUNDS.catalog;
}

export function backgroundCreditForPath(pathname: string): string | null {
  if (pathname.startsWith('/kitchen')) return 'Colin Watts / Unsplash';
  if (pathname.startsWith('/dining') || pathname.startsWith('/blogs') || pathname.startsWith('/connect') || pathname.startsWith('/trade')) {
    return 'Amrit Das / Unsplash';
  }
  if (pathname.startsWith('/home-decors') || pathname.startsWith('/objects')) {
    return 'Felis Amafeles / Unsplash';
  }
  if (pathname.startsWith('/artists') || pathname.startsWith('/craft-process') || pathname.startsWith('/admin')) {
    return 'Rahim Saikat / Unsplash';
  }
  return null;
}