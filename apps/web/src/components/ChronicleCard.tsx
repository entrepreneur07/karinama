import Image from 'next/image';
import Link from 'next/link';
import type { Chronicle } from '@/lib/api';

export function ChronicleCard({ chronicle }: { chronicle: Chronicle }) {
  return (
    <Link
      href={`/chronicles/${chronicle.slug}`}
      className="group block overflow-hidden bg-obsidian-soft text-kora"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {chronicle.heroImageUrl ? (
          <Image
            src={chronicle.heroImageUrl}
            alt={chronicle.title}
            fill
            className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-obsidian" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        <div className="absolute bottom-0 p-6">
          <p className="text-brass text-xs tracking-widest2">{chronicle.code}</p>
          <h2 className="font-display text-3xl mt-2">{chronicle.title}</h2>
          {chronicle.subtitle && (
            <p className="text-sm text-kora/70 mt-1">{chronicle.subtitle}</p>
          )}
        </div>
      </div>
      <div className="p-6 border-t border-kora/10">
        <p className="text-sm text-kora/70 line-clamp-2">{chronicle.storyHook}</p>
        <p className="mt-4 text-xs uppercase tracking-widest text-brass group-hover:underline">
          Read chronicle →
        </p>
      </div>
    </Link>
  );
}