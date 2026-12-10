import { ABOUT_NAV_ITEMS } from '@/lib/aboutNav';

export const SHOP_NAV_ITEMS = [
  { href: '/kitchen', label: 'Kitchen', description: 'Brass, copper, hearth objects' },
  { href: '/dining', label: 'Dining', description: 'Runners, serveware, ritual table' },
  { href: '/home-decors', label: 'Decor', description: 'Lacquer, weave, architectural pieces' },
  { href: '/objects', label: 'All objects', description: 'Full documented catalog' },
] as const;

export const CHRONICLE_NAV_ITEMS = [
  { href: '/artists', label: 'Artists', description: 'Named makers & clusters' },
  { href: '/blogs', label: 'Blogs', description: 'Field notes from the studio' },
] as const;

export const SERVICE_NAV_ITEMS = [
  { href: '/orders/track', label: 'Track order' },
  { href: '/shipping', label: 'Shipping' },
  { href: '/returns', label: 'Returns' },
  { href: '/trade', label: 'Trade & wholesale' },
  { href: '/connect', label: 'Connect' },
] as const;

export const MOBILE_NAV_SECTIONS = [
  { title: 'Shop', items: SHOP_NAV_ITEMS },
  { title: 'Chronicle', items: CHRONICLE_NAV_ITEMS },
  { title: 'About', items: ABOUT_NAV_ITEMS },
  { title: 'Service', items: SERVICE_NAV_ITEMS },
] as const;