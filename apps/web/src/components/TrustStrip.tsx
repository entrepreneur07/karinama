import Link from 'next/link';

const DEFAULT_ITEMS: { label: string; detail: string; href?: string }[] = [
  { label: 'Pan-India delivery', detail: 'Insured courier' },
  { label: 'Artisan documented', detail: 'Cluster & maker on every PDP' },
  { label: 'Secure checkout', detail: 'UPI · cards · netbanking' },
  { label: 'Returns guidance', detail: 'See policy', href: '/returns' },
];

type TrustStripProps = {
  className?: string;
  /** On home shop band — light text on dark background */
  tone?: 'cream' | 'dark';
};

export function TrustStrip({ className = '', tone = 'cream' }: TrustStripProps) {
  const onDark = tone === 'dark';
  const shell = onDark
    ? 'border-y border-white/10 bg-void/50 text-brass-light'
    : 'border-y border-brass/15 bg-kora-dark text-ink';
  const title = onDark ? 'text-brass-light' : 'text-brass';
  const titleHover = onDark ? 'hover:text-brass-light' : 'hover:text-brass-light';
  const detail = onDark ? 'text-brass-light/65' : 'text-ink-muted';

  return (
    <div className={`${shell} ${className}`} aria-label="Shopping assurances">
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-brass/15 lg:py-7">
        {DEFAULT_ITEMS.map((item) => (
          <li key={item.label} className="text-center sm:text-left lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] ${title}`}
            >
              {item.href ? (
                <Link href={item.href} className={titleHover}>
                  {item.label}
                </Link>
              ) : (
                item.label
              )}
            </p>
            <p className={`mt-1 text-xs font-medium ${detail}`}>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}