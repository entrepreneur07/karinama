type OrnamentRuleProps = {
  className?: string;
  /** Gold on dark canvas (default) or cream on photo heroes */
  variant?: 'gold' | 'cream';
  /** Wider lines for section breaks */
  size?: 'sm' | 'md';
};

/** Traditional diamond-and-line divider — echoes Karinama Way borders. */
export function OrnamentRule({
  className = '',
  variant = 'gold',
  size = 'md',
}: OrnamentRuleProps) {
  const line =
    variant === 'cream' ? 'bg-gradient-to-r from-transparent via-brass-light/55 to-transparent' : 'bg-gradient-to-r from-transparent via-brass/45 to-transparent';
  const gem = variant === 'cream' ? 'border-brass-light/70 bg-brass-light/10' : 'border-brass/55 bg-brass/10';
  const maxW = size === 'sm' ? 'max-w-[72px]' : 'max-w-[140px]';

  return (
    <div
      className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}
      aria-hidden
    >
      <span className={`h-px flex-1 ${maxW} ${line}`} />
      <span className={`h-2 w-2 shrink-0 rotate-45 border ${gem}`} />
      <span className={`h-px flex-1 ${maxW} ${line}`} />
    </div>
  );
}