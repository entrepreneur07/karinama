import Link from 'next/link';
import { BrandEmblem } from '@/components/BrandEmblem';
import { SiteHeaderNav } from '@/components/SiteHeaderNav';

type HeaderProps = {
  variant?: 'solid' | 'overlay';
  overlayTone?: 'light' | 'muted';
};

export function Header({ variant = 'solid', overlayTone = 'muted' }: HeaderProps) {
  if (variant === 'overlay') {
    const onDark = overlayTone === 'light';
    const navTone = onDark ? 'light' : 'dark';
    const inquire = onDark
      ? 'shrink-0 text-[10px] sm:text-xs font-medium uppercase tracking-widest text-brass-light border border-brass-light/55 px-3 py-2 sm:px-4 hover:bg-black/25 transition-colors'
      : 'shrink-0 text-[10px] sm:text-xs font-medium uppercase tracking-widest text-brass-dark border border-brass/50 px-3 py-2 sm:px-4 hover:bg-brass/15 transition-colors';

    return (
      <header className="absolute inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-4 group shrink">
              <BrandEmblem size="sm" className="!h-9 !w-9 sm:!h-11 sm:!w-11" />
              <BrandMark overlay overlayOnDark={onDark} compact />
            </Link>
            <Link href="/trade" className={inquire}>
              Inquire
            </Link>
          </div>
          <div
            className={`mt-3 border-t pt-3 lg:mt-2 lg:border-0 lg:pt-0 ${onDark ? 'border-white/10' : 'border-obsidian/10'}`}
          >
            <SiteHeaderNav tone={navTone} />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brass/20 bg-kora pt-[env(safe-area-inset-top)]">
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-6 md:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-4 group">
            <BrandEmblem size="sm" className="!h-9 !w-9 sm:!h-11 sm:!w-11" />
            <BrandMark compact />
          </Link>
          <Link
            href="/trade"
            className="shrink-0 text-[10px] sm:text-xs font-medium uppercase tracking-widest text-brass-dark border border-brass/50 px-3 py-2 sm:px-4 hover:bg-brass hover:text-kora transition-colors"
          >
            Inquire
          </Link>
        </div>
        <div className="mt-3 border-t border-obsidian/10 pt-3 lg:mt-4 lg:border-0 lg:pt-0">
          <SiteHeaderNav tone="cream" />
        </div>
      </div>
    </header>
  );
}

function BrandMark({
  overlay = false,
  overlayOnDark = false,
  compact = false,
}: {
  overlay?: boolean;
  overlayOnDark?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="min-w-0">
      <p
        className={`truncate font-display text-base sm:text-xl tracking-[0.12em] sm:tracking-[0.2em] transition-colors ${
          overlay
            ? overlayOnDark
              ? 'text-brass-light group-hover:text-brass-light'
              : 'text-brass-dark group-hover:text-brass'
            : 'text-obsidian group-hover:text-brass-dark'
        }`}
      >
        KARINAMA
      </p>
      {!compact && (
        <p
          className={`hidden text-[10px] uppercase tracking-widest2 sm:block ${
            overlay
              ? overlayOnDark
                ? 'text-brass-light/70'
                : 'text-brass-dark/65'
              : 'text-obsidian/50'
          }`}
        >
          Chronicles of the Hand
        </p>
      )}
      {compact && (
        <p
          className={`truncate text-[9px] uppercase tracking-[0.2em] sm:hidden ${
            overlay
              ? overlayOnDark
                ? 'text-brass-light/70'
                : 'text-brass-dark/65'
              : 'text-obsidian/50'
          }`}
        >
          Chronicles
        </p>
      )}
    </div>
  );
}