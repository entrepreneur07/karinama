import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-32 text-center">
      <p className="text-xs uppercase tracking-widest2 text-brass-dark">404</p>
      <h1 className="font-display text-5xl text-obsidian mt-4">Not in the chronicle</h1>
      <Link href="/" className="inline-block mt-8 text-xs uppercase tracking-widest text-brass hover:underline">
        Return home
      </Link>
    </div>
  );
}