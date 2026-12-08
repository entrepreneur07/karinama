'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BrandEmblem } from '@/components/BrandEmblem';
import { Footer } from '@/components/Footer';
import { ShopCategorySection } from '@/components/ShopCategorySection';
import { TrustStrip } from '@/components/TrustStrip';
import { useEffect, useState } from 'react';

const HERO_IMAGES = [
  '/hero/hero-01.jpg',
  '/hero/hero-02.jpg',
  '/hero/hero-03.jpg',
  '/hero/hero-04.jpg',
] as const;

const NAV_LINKS = [
  { href: '/kitchen', label: 'Kitchen' },
  { href: '/dining', label: 'Dining' },
  { href: '/home-decors', label: 'Decor' },
  { href: '/objects', label: 'Objects' },
  { href: '/artists', label: 'Artists' },
  { href: '/connect', label: 'Connect' },
] as const;

const ROTATE_MS = 7000;
const FADE_MS = 1400;

function scrollToShop() {
  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
}

export function LandingHero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % HERO_IMAGES.length);
        setVisible(true);
      }, FADE_MS);
    }, ROTATE_MS);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (window.location.hash !== '#shop') return;
    window.requestAnimationFrame(() => scrollToShop());
  }, []);

  return (
    <div className="bg-obsidian">
      <section className="relative min-h-[100svh] w-full overflow-x-clip text-kora">
        <HeroMotionLayer src={HERO_IMAGES[index]} visible={visible} />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/45"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[100svh] flex-col pt-[max(0.5rem,env(safe-area-inset-top))]">
          <header className="px-4 py-4 md:px-10 md:py-7">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                className="shrink-0 transition-opacity hover:opacity-90"
                aria-label="Karinama home"
              >
                <BrandEmblem size="xs" priority />
              </Link>
              <Link
                href="/trade"
                className="shrink-0 border border-brass-light/55 px-3 py-2 text-[10px] font-medium uppercase tracking-widest text-brass-light"
              >
                Inquire
              </Link>
            </div>
            <nav
              className="mt-3 flex gap-4 overflow-x-auto whitespace-nowrap border-t border-white/10 pt-3 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
              aria-label="Main mobile"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-brass-light/85"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <nav
              className="mt-4 hidden items-center justify-center gap-x-6 lg:flex lg:gap-x-8"
              aria-label="Main"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.28em] text-brass-light/85 transition-colors hover:text-brass-light"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center px-4 pb-32 pt-6 text-center sm:px-6 md:pb-24">
            <h1 className="max-w-full font-display text-[clamp(1.65rem,7.5vw,6rem)] font-medium leading-tight tracking-[0.1em] text-brass-light drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)] sm:tracking-[0.18em] md:tracking-[0.28em]">
              KARINAMA
            </h1>
            <p className="mt-3 max-w-[18rem] text-[9px] uppercase tracking-[0.22em] text-brass-light/75 sm:mt-4 sm:max-w-none sm:text-[10px] sm:tracking-[0.38em]">
              Chronicles of the Hand
            </p>
            <button
              type="button"
              onClick={scrollToShop}
              className="mt-8 border border-brass-light/60 bg-black/20 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-light backdrop-blur-sm transition-colors hover:border-brass-light hover:bg-black/35 sm:mt-10 sm:px-8 sm:tracking-[0.35em]"
            >
              Shop Now
            </button>
          </div>

          <HeroIndicators bottom={index} />
        </div>
      </section>

      <ShopCategorySection />
      <TrustStrip tone="dark" />
      <Footer variant="immersive" backgroundImage="/brand/footer-home-bazaar.jpg" />
    </div>
  );
}

function HeroIndicators({ bottom }: { bottom: number }) {
  return (
    <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 sm:bottom-8 sm:gap-6">
      <div className="flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <span
            key={HERO_IMAGES[i]}
            className={`h-[2px] transition-all duration-500 ${
              i === bottom ? 'w-8 bg-brass-light/90' : 'w-3 bg-brass-light/35'
            }`}
            aria-hidden
          />
        ))}
      </div>
      <button
        type="button"
        onClick={scrollToShop}
        className="text-[9px] uppercase tracking-[0.35em] text-brass-light/60 transition-colors hover:text-brass-light"
        aria-label="Scroll to shop"
      >
        Scroll ↓
      </button>
    </div>
  );
}

function HeroMotionLayer({ src, visible }: { src: string; visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 transition-opacity ease-in-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:scale-105 sm:animate-[heroKenBurns_18s_ease-in-out_infinite_alternate]"
      />
    </div>
  );
}