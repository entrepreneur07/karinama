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
    <header className="relative flex min-h-[48dvh] items-end overflow-hidden bg-obsidian text-kora md:min-h-[44vh]">
      <Image src={image} alt="" fill className="object-cover object-center" priority sizes="100vw" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-obsidian/88"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-[5.5rem] md:px-10 md:pt-[6rem]">
        {eyebrow && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-brass-light">{eyebrow}</p>
        )}
        <h1 className="mt-4 font-display text-5xl font-medium tracking-wide text-kora md:text-6xl">{title}</h1>
        {tagline && (
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-brass-light/95">
            {tagline}
          </p>
        )}
        {description && (
          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-kora/95">{description}</p>
        )}
        {children}
      </div>
    </header>
  );
}