import Image from 'next/image';
import Link from 'next/link';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';

export const SHOP_PANELS = [
  { label: 'Kitchen', href: '/kitchen', image: '/hero/hero-04.jpg' },
  { label: 'Dining', href: '/dining', image: '/hero/hero-02.jpg' },
  { label: 'Decor', href: '/home-decors', image: '/hero/hero-03.jpg' },
] as const;

export function ShopCategoryPanels({ className = '' }: { className?: string }) {
  return (
    <div className={`flex w-full flex-col md:flex-row ${className}`}>
      {SHOP_PANELS.map((panel) => (
        <Link
          key={panel.href}
          href={panel.href}
          className="group relative min-h-[28svh] flex-1 overflow-hidden sm:min-h-[30svh] md:min-h-0"
        >
          <Image
            src={panel.image}
            alt=""
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/25" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-2xl uppercase tracking-[0.25em] text-brass-light md:text-3xl">
              {panel.label}
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-brass-light/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Enter →
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}