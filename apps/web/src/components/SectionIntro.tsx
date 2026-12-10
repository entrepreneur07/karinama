import { OrnamentRule } from '@/components/OrnamentRule';
import { typeLabel } from '@/lib/typography';

type SectionIntroProps = {
  script?: string;
  eyebrow?: string;
  title?: string;
  align?: 'center' | 'left';
  className?: string;
  ornament?: 'gold' | 'cream';
};

/** Editorial block heading — script line, ornament, optional title. */
export function SectionIntro({
  script,
  eyebrow,
  title,
  align = 'center',
  className = '',
  ornament = 'gold',
}: SectionIntroProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <header className={`max-w-3xl ${alignClass} ${className}`}>
      {script && (
        <p className="font-display text-[1.05rem] tracking-[0.12em] text-brass">{script}</p>
      )}
      {(script || eyebrow) && <OrnamentRule className="mt-5" variant={ornament} size="sm" />}
      {eyebrow && <p className={`mt-5 ${typeLabel}`}>{eyebrow}</p>}
      {title && (
        <h2 className="mt-4 font-display text-[clamp(1.65rem,3.5vw,2.35rem)] font-normal leading-snug tracking-[0.06em] text-ink">
          {title}
        </h2>
      )}
    </header>
  );
}