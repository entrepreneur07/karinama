import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';

type Props = {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  script?: string;
  className?: string;
};

export function AuthAtelierPanel({
  children,
  title,
  subtitle,
  eyebrow = 'Your Karinama',
  script = 'कारी-नामा',
  className = '',
}: Props) {
  return (
    <div className={`texture-grain w-full max-w-md ${className}`}>
      <div className="surface-atelier px-7 py-9 sm:px-9 sm:py-11">
        <div className="text-center">
          <ScriptAccent>{script}</ScriptAccent>
          <OrnamentRule className="mx-auto mt-4 max-w-[10rem]" />
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-brass">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.75rem,5vw,2.25rem)] font-normal tracking-[0.04em] text-ink">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 text-sm font-normal leading-relaxed text-ink-muted">{subtitle}</p>
          ) : null}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}