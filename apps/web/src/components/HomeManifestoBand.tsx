import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';

/** Former hero slides 2–4 — static editorial lines below the fixed home hero. */
const MANIFESTO_LINES = [
  'Curating 100% authentic, traditional Indian handicrafts for modern homes.',
  'Rooted in a tradition thousands of years old.',
  'Every piece carries the hand that made it.',
] as const;

export function HomeManifestoBand() {
  return (
    <section
      aria-label="Karinama manifesto"
      className="texture-grain border-y border-brass/12 bg-kora px-4 py-14 sm:px-6 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <ScriptAccent className="text-center" />
        <OrnamentRule className="mx-auto mt-4 max-w-sm" />
        <ul className="mt-10 space-y-8 md:space-y-10">
          {MANIFESTO_LINES.map((line) => (
            <li key={line}>
              <p className="font-display text-[clamp(1.15rem,3.2vw,1.65rem)] font-normal leading-snug tracking-[0.05em] text-ink/92 text-balance">
                {line}
              </p>
            </li>
          ))}
        </ul>
        <OrnamentRule className="mx-auto mt-10 max-w-sm" />
      </div>
    </section>
  );
}