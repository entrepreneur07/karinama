import { databaseUnavailableMessage } from '@/lib/dbUnavailable';

export function DatabaseUnavailable() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20 text-center">
      <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Connection</p>
      <h1 className="mt-4 font-display text-3xl text-obsidian">Database unavailable</h1>
      <p className="mt-4 text-sm text-obsidian/65 leading-relaxed">{databaseUnavailableMessage()}</p>
      <p className="mt-6 text-xs text-obsidian/45">
        Wake Neon in the console (SQL → <code className="text-obsidian/70">SELECT 1</code>), then
        refresh. Restart <code className="text-obsidian/70">npm run dev</code> after env changes.
      </p>
    </div>
  );
}