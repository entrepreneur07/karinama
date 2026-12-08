import Image from 'next/image';

type InnerPageHeroProps = {
  image: string;
  eyebrow?: string;
  title: string;
  tagline?: string;
  description?: string;
  children?: React.ReactNode;
};

/** Full-bleed photo + dark gradient — same language as the home hero, no cream wash. */
export function InnerPageHero({
  image,
  eyebrow,
  title,
  tagline,
  description,
  children,
}: InnerPageHeroProps) {
  return (
    <header className="relative flex min-h-[42svh] items-end overflow-x-clip bg-obsidian text-kora sm:min-h-[48dvh] md:min-h-[44vh]">
      <Image src={image} alt="" fill className="object-cover object-center" priority sizes="100vw" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-obsidian/88"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-[9.25rem] sm:px-6 sm:pb-14 sm:pt-[8.75rem] md:px-10 lg:pt-[7rem]">
        {eyebrow && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-light sm:tracking-[0.4em]">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-[clamp(1.75rem,7vw,3.75rem)] font-medium leading-tight tracking-wide text-kora sm:mt-4">
          {title}
        </h1>
        {tagline && (
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-brass-light/95 sm:mt-3 sm:text-sm sm:tracking-[0.25em]">
            {tagline}
          </p>
        )}
        {description && (
          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-kora/95 sm:mt-6 sm:text-base">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}