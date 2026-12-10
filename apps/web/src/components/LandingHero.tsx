'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BrandEmblem } from '@/components/BrandEmblem';
import { Footer } from '@/components/Footer';
import { HomeManifestoBand } from '@/components/HomeManifestoBand';
import KarinamaWay from '@/components/KarinamaWay';
import { ShopCategorySection } from '@/components/ShopCategorySection';
import { SiteHeaderNav } from '@/components/SiteHeaderNav';
import { HERO_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { useEffect } from 'react';

const HERO_IMAGE = '/hero/hero-01.jpg';

function scrollToShop() {
  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
}

export function LandingHero() {
  useEffect(() => {
    if (window.location.hash !== '#shop') return;
    window.requestAnimationFrame(() => scrollToShop());
  }, []);

  return (
    <div className="bg-void">
      <section className="relative min-h-[100svh] w-full overflow-x-clip text-brass-light">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Traditional Indian handcrafted kitchen, brass, and artisan atelier — Karinama"
            fill
            priority
            quality={HERO_IMAGE_QUALITY}
            sizes="100vw"
            className="object-cover object-center sm:scale-105 sm:animate-[heroKenBurns_22s_ease-in-out_infinite_alternate] motion-reduce:scale-100 motion-reduce:transform-none motion-reduce:animate-none"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-void/55"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[100svh] flex-col pt-[max(0.5rem,env(safe-area-inset-top))]">
          <header className="px-4 py-4 md:px-10 md:py-7">
            <Link
              href="/"
              className="inline-flex shrink-0 transition-opacity hover:opacity-90"
              aria-label="Karinama home"
            >
              <BrandEmblem size="xs" priority />
            </Link>
            <div className="mt-3 border-t border-white/10 pt-3 lg:mt-4 lg:border-0 lg:pt-0">
              <SiteHeaderNav tone="light" />
            </div>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center px-4 pb-28 pt-6 text-center sm:px-6 md:pb-24">
            <div className="hero-slide-text text-brass-light drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
              <h1 className="max-w-full font-display text-[clamp(1.65rem,7.5vw,6rem)] font-normal leading-tight tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.32em]">
                KARINAMA
              </h1>
              <p className="mt-3 max-w-[18rem] text-[9px] uppercase tracking-[0.22em] text-brass-light/75 sm:mt-4 sm:max-w-none sm:text-[10px] sm:tracking-[0.38em]">
                Chronicles of the Hand
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToShop}
              className="btn-atelier mt-8 sm:mt-10 sm:px-8 sm:tracking-[0.35em]"
            >
              Shop Now
            </button>
          </div>

          <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 sm:bottom-8">
            <button
              type="button"
              onClick={scrollToShop}
              className="text-[9px] uppercase tracking-[0.35em] text-brass-light/60 transition-colors hover:text-brass-light"
              aria-label="Scroll to manifesto and shop"
            >
              Scroll ↓
            </button>
          </div>
        </div>
      </section>

      <HomeManifestoBand />
      <ShopCategorySection />
      <KarinamaWay />
      <Footer variant="immersive" backgroundImage="/brand/footer-home-bazaar.jpg" />
    </div>
  );
}