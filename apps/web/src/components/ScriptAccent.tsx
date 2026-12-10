/** Devanagari eyebrow — sparse brand moments (emblem echo). */
export function ScriptAccent({
  children = 'कारी-नामा',
  className = '',
}: {
  children?: string;
  className?: string;
}) {
  return (
    <p className={`font-display text-[1.05rem] tracking-[0.12em] text-brass ${className}`}>
      {children}
    </p>
  );
}