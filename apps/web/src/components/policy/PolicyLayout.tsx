import Link from 'next/link';

export function PolicyLayout({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl bg-kora px-6 py-16 md:py-24">
      <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">{eyebrow}</p>
      <h1 className="mt-4 font-display text-4xl font-medium text-obsidian md:text-5xl">{title}</h1>
      <div className="mt-10 space-y-6 text-base font-medium leading-relaxed text-obsidian/85">{children}</div>
      <Link
        href="/objects"
        className="mt-12 inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-obsidian/55 hover:text-brass-dark"
      >
        ← Shop objects
      </Link>
    </article>
  );
}