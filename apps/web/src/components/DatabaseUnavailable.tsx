import Link from 'next/link';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';
import { databaseUnavailableMessage } from '@/lib/dbUnavailable';

export function DatabaseUnavailable() {
  return (
    <div className="texture-grain flex min-h-[50vh] items-center justify-center bg-kora px-4 py-20">
      <div className="max-w-xl text-center">
        <ScriptAccent />
        <OrnamentRule className="mx-auto mt-4 max-w-[6rem]" />
        <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.35em] text-brass">Connection</p>
        <h1 className="mt-4 font-display text-3xl font-normal text-ink">Studio ledger paused</h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{databaseUnavailableMessage()}</p>
        <p className="mt-6 text-xs text-ink/45">
          Wake Neon in the console (SQL → <code className="text-ink/70">SELECT 1</code>), then refresh.
        </p>
        <Link href="/" className="nav-chip mt-8 inline-flex">
          Return home
        </Link>
      </div>
    </div>
  );
}