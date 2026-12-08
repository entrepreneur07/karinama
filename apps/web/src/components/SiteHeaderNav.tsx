import Link from 'next/link';

const LINKS = [
  { href: '/kitchen', label: 'Kitchen' },
  { href: '/dining', label: 'Dining' },
  { href: '/home-decors', label: 'Decor' },
  { href: '/artists', label: 'Artists' },
  { href: '/objects', label: 'Objects' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/connect', label: 'Connect' },
] as const;

type NavTone = 'light' | 'dark' | 'cream';

const toneClass: Record<NavTone, string> = {
  light: 'text-brass-light/85 hover:text-brass-light',
  dark: 'text-brass-dark/90 hover:text-brass',
  cream: 'text-obsidian/80 hover:text-brass-dark',
};

export function SiteHeaderNav({
  tone,
  className = '',
}: {
  tone: NavTone;
  className?: string;
}) {
  const link = toneClass[tone];

  return (
    <>
      <nav
        className={`hidden items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] lg:flex lg:gap-8 lg:text-xs lg:tracking-widest ${className}`}
        aria-label="Main"
      >
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={`shrink-0 transition-colors ${link}`}>
            {l.label}
          </Link>
        ))}
      </nav>
      <nav
        className={`flex w-full max-w-full gap-4 overflow-x-auto whitespace-nowrap pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden ${className}`}
        aria-label="Main mobile"
      >
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${link}`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}