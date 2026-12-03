import Image from 'next/image';
import Link from 'next/link';

const links = [
  { href: '/chronicles', label: 'Chronicles' },
  { href: '/objects', label: 'Objects' },
  { href: '/craft-process', label: 'Craft' },
  { href: '/trade', label: 'Trade' },
];

export function Header() {
  return (
    <header className="border-b border-brass/20 bg-kora/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-4 group">
          <Image
            src="/logo.jpg"
            alt="Karinama emblem"
            width={44}
            height={44}
            className="rounded-full border border-brass/40"
          />
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest text-obsidian/80 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-brass-dark"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/trade"
          className="text-xs font-medium uppercase tracking-widest text-brass-dark border border-brass/50 px-4 py-2 hover:bg-brass hover:text-kora transition-colors"
        >
          Inquire
        </Link>
      </div>
    </header>
  );
}

function BrandMark() {
  return (
    <div>
      <p className="font-display text-xl tracking-[0.2em] text-obsidian group-hover:text-brass-dark transition-colors">
        KARI · NAMA
      </p>
      <p className="text-[10px] uppercase tracking-widest2 text-obsidian/50">
        Chronicles of the Hand
      </p>
    </div>
  );
}