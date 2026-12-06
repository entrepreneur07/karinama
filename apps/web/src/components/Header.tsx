import Link from 'next/link';
import { BrandEmblem } from '@/components/BrandEmblem';

const links = [
  { href: '/kitchen', label: 'Kitchen' },
  { href: '/dining', label: 'Dining' },
  { href: '/home-decors', label: 'Decor' },
  { href: '/artists', label: 'Artists' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/connect', label: 'Connect' },
];

type HeaderProps = {
  /** Transparent bar with brass type — floats over page imagery (home-style) */
  variant?: 'solid' | 'overlay';
  /** `light`: home / dark hero · `muted`: faded cream pages (catalog, product) */
  overlayTone?: 'light' | 'muted';
};

export function Header({ variant = 'solid', overlayTone = 'muted' }: HeaderProps) {
  if (variant === 'overlay') {
    const onDark = overlayTone === 'light';
    const navLink = onDark
      ? 'text-brass-light/85 transition-colors hover:text-brass-light'
      : 'text-brass-dark/90 transition-colors hover:text-brass';
    const inquire = onDark
      ? 'shrink-0 text-xs font-medium uppercase tracking-widest text-brass-light border border-brass-light/55 px-4 py-2 hover:bg-black/25 hover:text-brass-light transition-colors'
      : 'shrink-0 text-xs font-medium uppercase tracking-widest text-brass-dark border border-brass/50 px-4 py-2 hover:bg-brass/15 hover:text-brass transition-colors';

    return (
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 md:px-10 md:py-6">
          <Link href="/" className="flex items-center gap-4 group shrink-0">
            <BrandEmblem size="sm" />
            <BrandMark overlay overlayOnDark={onDark} />
          </Link>
          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={navLink}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/trade" className={inquire}>
            Inquire
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brass/20 bg-kora">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-4 group">
          <BrandEmblem size="sm" />
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest text-obsidian/80 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-brass-dark">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/trade"
          className="text-xs font-medium uppercase tracking-widest text-brass-dark border border-brass/50 px-4 py-2 hover:bg-brass hover:text-kora transition-colors"
        >
          Inquire
        </Link>
      </div>
    </header>
  );
}

function BrandMark({
  overlay = false,
  overlayOnDark = false,
}: {
  overlay?: boolean;
  overlayOnDark?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-display text-xl tracking-[0.2em] transition-colors ${
          overlay
            ? overlayOnDark
              ? 'text-brass-light group-hover:text-brass-light'
              : 'text-brass-dark group-hover:text-brass'
            : 'text-obsidian group-hover:text-brass-dark'
        }`}
      >
        KARINAMA
      </p>
      <p
        className={`text-[10px] uppercase tracking-widest2 ${
          overlay
            ? overlayOnDark
              ? 'text-brass-light/70'
              : 'text-brass-dark/65'
            : 'text-obsidian/50'
        }`}
      >
        Chronicles of the Hand
      </p>
    </div>
  );
}