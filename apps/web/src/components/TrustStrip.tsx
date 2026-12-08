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
    ? 'border-y border-white/10 bg-obsidian/50 text-kora'
    : 'border-y border-obsidian/10 bg-kora-dark/60 text-obsidian';
  const title = onDark ? 'text-brass-light' : 'text-brass-dark';
  const titleHover = onDark ? 'hover:text-kora' : 'hover:text-brass';
  const detail = onDark ? 'text-kora/65' : 'text-obsidian/55';

  return (
    <div className={`${shell} ${className}`} aria-label="Shopping assurances">
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:py-6">
        {DEFAULT_ITEMS.map((item) => (
          <li key={item.label} className="text-center sm:text-left">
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