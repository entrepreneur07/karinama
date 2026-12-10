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
    return (
      <header className="absolute inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-4 group">
            <BrandEmblem size="sm" className="!h-9 !w-9 sm:!h-11 sm:!w-11" />
            <BrandMark overlay overlayOnDark={onDark} compact />
          </Link>
          <div
            className={`mt-3 border-t pt-3 lg:mt-2 lg:border-0 lg:pt-0 ${onDark ? 'border-white/10' : 'border-brass/10'}`}
          >
            <SiteHeaderNav tone={navTone} />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brass/20 bg-kora/90 pt-[env(safe-area-inset-top)] shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md supports-[backdrop-filter]:bg-kora/82">
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-6 md:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-4 group">
          <BrandEmblem size="sm" className="!h-9 !w-9 sm:!h-11 sm:!w-11" />
          <BrandMark compact />
        </Link>
        <div className="mt-3 border-t border-brass/10 pt-3 lg:mt-4 lg:border-0 lg:pt-0">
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
        className={`truncate font-display text-base font-semibold sm:text-xl tracking-[0.14em] sm:tracking-[0.18em] transition-colors ${
          overlay
            ? overlayOnDark
              ? 'text-brass-light group-hover:text-brass-light'
              : 'text-brass-dark group-hover:text-brass'
            : 'text-brass group-hover:text-brass-light'
        }`}
      >
        KARINAMA
      </p>
      {!compact && (
        <p
          className={`hidden font-sans text-[11px] font-medium uppercase tracking-[0.28em] sm:block ${
            overlay
              ? overlayOnDark
                ? 'text-brass-light/70'
                : 'text-brass-dark/65'
              : 'text-ink-muted'
          }`}
        >
          Chronicles of the Hand
        </p>
      )}
      {compact && (
        <p
          className={`truncate font-sans text-[10px] font-medium uppercase tracking-[0.18em] sm:hidden ${
            overlay
              ? overlayOnDark
                ? 'text-brass-light/70'
                : 'text-brass-dark/65'
              : 'text-ink-muted'
          }`}
        >
          Chronicles
        </p>
      )}
    </div>
  );
}