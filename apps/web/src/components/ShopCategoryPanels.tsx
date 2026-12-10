import Image from 'next/image';
import Link from 'next/link';
import { OrnamentRule } from '@/components/OrnamentRule';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';

export const SHOP_PANELS = [
  { label: 'Kitchen', href: '/kitchen', image: '/hero/hero-04.jpg' },
  { label: 'Dining', href: '/dining', image: '/hero/hero-02.jpg' },
  { label: 'Decor', href: '/home-decors', image: '/hero/hero-03.jpg' },
] as const;

export function ShopCategoryPanels({ className = '' }: { className?: string }) {
  return (
    <div className={`flex w-full flex-col md:flex-row ${className}`}>
      {SHOP_PANELS.map((panel, i) => (
        <Link
          key={panel.href}
          href={panel.href}
          className={`group relative min-h-[28svh] flex-1 overflow-hidden sm:min-h-[30svh] md:min-h-0 ${
            i > 0 ? 'border-t border-brass/20 md:border-t-0 md:border-l md:border-brass/25' : ''
          }`}
        >
          <Image
            src={panel.image}
            alt=""
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-[1.25s] ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-void/55 via-black/25 to-void/70 transition-opacity duration-500 group-hover:opacity-90"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-3 border border-brass-light/15 opacity-60 transition-opacity duration-500 group-hover:opacity-100 sm:inset-4 md:inset-5"
            aria-hidden
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <OrnamentRule className="mb-5 opacity-80" variant="cream" size="sm" />
            <p className="font-display text-[clamp(1.35rem,4vw,2rem)] font-normal uppercase tracking-[0.32em] text-brass-light drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)] md:tracking-[0.38em]">
              {panel.label}
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.38em] text-brass-light/75 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              Enter the atelier →
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}