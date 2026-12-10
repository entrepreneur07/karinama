import Image from 'next/image';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';
import { HERO_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { IMAGE_CREDITS } from '@/lib/pageBackgrounds';
import { typeBodySm, typeLabelOnDark } from '@/lib/typography';

type InnerPageHeroProps = {
  image: string;
  /** Devanagari script line above the eyebrow */
  script?: string;
  eyebrow?: string;
  title: string;
  tagline?: string;
  description?: string;
  imageAlt?: string;
  children?: React.ReactNode;
};

/** Full-bleed photo + dark gradient — same language as the home hero, no cream wash. */
export function InnerPageHero({
  image,
  script,
  eyebrow,
  title,
  tagline,
  description,
  imageAlt,
  children,
}: InnerPageHeroProps) {
  const credit = IMAGE_CREDITS[image];

  return (
    <header className="relative flex min-h-[42svh] items-end overflow-x-clip bg-void text-brass-light sm:min-h-[48dvh] md:min-h-[44vh]">
      <div className="atelier-photo atelier-photo--editorial absolute inset-0">
        <Image
          src={image}
          alt={imageAlt ?? `${title} — Karinama handcrafted objects`}
          fill
          priority
          quality={HERO_IMAGE_QUALITY}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="atelier-photo__wash" aria-hidden />
        <div className="atelier-photo__vignette" aria-hidden />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-void/88"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-[9.25rem] sm:px-6 sm:pb-14 sm:pt-[8.75rem] md:px-10 lg:pt-[7rem]">
        {script && <ScriptAccent className="text-brass-light">{script}</ScriptAccent>}
        {eyebrow && <p className={script ? `mt-4 ${typeLabelOnDark}` : typeLabelOnDark}>{eyebrow}</p>}
        <h1 className="mt-3 font-display text-[clamp(1.85rem,7vw,3.75rem)] font-normal leading-[1.08] tracking-[0.06em] text-brass-light sm:mt-4">
          {title}
        </h1>
        <OrnamentRule className="mt-6 max-w-sm" variant="cream" />
        {tagline && (
          <p className={`mt-2 sm:mt-3 ${typeLabelOnDark} normal-case tracking-[0.14em] text-brass-light/95`}>
            {tagline}
          </p>
        )}
        {description && (
          <p className={`mt-4 max-w-xl sm:mt-6 ${typeBodySm} text-brass-light/95`}>
            {description}
          </p>
        )}
        {children}
        {credit ? (
          <p className="mt-6 text-[9px] font-medium uppercase tracking-[0.2em] text-brass-light/45">
            {credit}
          </p>
        ) : null}
      </div>
    </header>
  );
}