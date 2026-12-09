import { LandingHero } from '@/components/LandingHero';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: { absolute: 'Karinama — Chronicles of the Hand' },
  description:
    'Discover Karinama — a Varanasi atelier curating authentic traditional Indian kitchen, dining, and home craft with documented artisan provenance and pan-India delivery.',
  path: '/',
});

export default function HomePage() {
  return <LandingHero />;
}