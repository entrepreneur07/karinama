'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BrandEmblem } from '@/components/BrandEmblem';
import { Footer } from '@/components/Footer';
import { ShopCategorySection } from '@/components/ShopCategorySection';
import { SiteHeaderNav } from '@/components/SiteHeaderNav';
import { HERO_IMAGE_QUALITY, prefetchableNextImageUrl } from '@/lib/imageDefaults';
import { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    image: '/hero/hero-01.jpg',
    title: 'KARINAMA',
    tagline: 'Chronicles of the Hand',
    titleClass:
      'hero-slide-text max-w-full font-display text-[clamp(1.65rem,7.5vw,6rem)] font-medium leading-tight tracking-[0.1em] text-brass-light sm:tracking-[0.18em] md:tracking-[0.28em]',
  },
  {
    image: '/hero/hero-02.jpg',
    title: 'Curating 100% Authentic, Traditional Indian Handicrafts for Modern Homes',
    titleClass:
      'hero-slide-text mx-auto max-w-4xl font-display text-[clamp(1.05rem,3.2vw,2.15rem)] font-medium leading-snug tracking-[0.06em] text-brass-light sm:tracking-[0.1em] md:leading-tight',
  },
  {
    image: '/hero/hero-03.jpg',
    title: 'Rooted in a Tradition Thousands of Years Old',
    titleClass:
      'hero-slide-text mx-auto max-w-3xl font-display text-[clamp(1.15rem,3.8vw,2.35rem)] font-medium leading-snug tracking-[0.08em] text-brass-light sm:tracking-[0.12em]',
  },
  {
    image: '/hero/hero-04.jpg',
    title: 'Every Piece Carries the Hand That Made It',
    titleClass:
      'hero-slide-text mx-auto max-w-3xl font-display text-[clamp(1.15rem,3.8vw,2.35rem)] font-medium leading-snug tracking-[0.08em] text-brass-light sm:tracking-[0.12em]',
  },
] as const;

/** Time each slide stays visible before crossfade. */
const ROTATE_MS = 5000;
const FADE_MS = 1400;

function scrollToShop() {
  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
}

export function LandingHero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const nextIdx = (index + 1) % HERO_SLIDES.length;
    const href = prefetchableNextImageUrl(HERO_SLIDES[nextIdx].image, 1920);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'image';
    link.href = href;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [index]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % HERO_SLIDES.length);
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
        <HeroMotionLayer
          src={HERO_SLIDES[index].image}
          visible={visible}
          priority={index === 0}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/45"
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

          <div className="flex flex-1 flex-col items-center justify-center px-4 pb-32 pt-6 text-center sm:px-6 md:pb-24">
            <HeroSlideCopy slide={HERO_SLIDES[index]} visible={visible} />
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
      <Footer variant="immersive" backgroundImage="/brand/footer-home-bazaar.jpg" />
    </div>
  );
}

function HeroIndicators({ bottom }: { bottom: number }) {
  return (
    <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 sm:bottom-8 sm:gap-6">
      <div className="flex gap-2">
        {HERO_SLIDES.map((slide, i) => (
          <span
            key={slide.image}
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

function HeroSlideCopy({
  slide,
  visible,
}: {
  slide: (typeof HERO_SLIDES)[number];
  visible: boolean;
}) {
  return (
    <div
      className={`text-brass-light drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-opacity ease-in-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <h1 className={slide.titleClass}>{slide.title}</h1>
      {'tagline' in slide && slide.tagline ? (
        <p className="mt-3 max-w-[18rem] text-[9px] uppercase tracking-[0.22em] text-brass-light/75 sm:mt-4 sm:max-w-none sm:text-[10px] sm:tracking-[0.38em]">
          {slide.tagline}
        </p>
      ) : null}
    </div>
  );
}

function HeroMotionLayer({
  src,
  visible,
  priority,
}: {
  src: string;
  visible: boolean;
  priority: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 transition-opacity ease-in-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <Image
        key={src}
        src={src}
        alt=""
        fill
        priority={priority}
        quality={HERO_IMAGE_QUALITY}
        sizes="100vw"
        className="object-cover object-center sm:scale-105 sm:animate-[heroKenBurns_18s_ease-in-out_infinite_alternate] motion-reduce:transform-none motion-reduce:animate-none"
      />
    </div>
  );
}