/** Warm shadow grade + vignette — aligns catalog shots with hero mood until bespoke photography lands. */
export function AtelierPhoto({
  children,
  className = '',
  variant = 'product',
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 'product' | 'portrait' | 'editorial';
}) {
  return (
    <div
      className={`atelier-photo atelier-photo--${variant} ${className}`}
      data-atelier-photo=""
    >
      {children}
      <div className="atelier-photo__wash" aria-hidden />
      <div className="atelier-photo__vignette" aria-hidden />
    </div>
  );
}