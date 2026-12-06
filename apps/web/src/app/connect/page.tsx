import Link from 'next/link';
import { TradeInquiryForm } from '@/components/TradeInquiryForm';

export const metadata = {
  title: 'Connect',
};

export default function ConnectPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid gap-16 lg:grid-cols-2">
      <div>
        <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Connect</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-obsidian">Trade &amp; studio</h1>
        <p className="mt-6 text-lg leading-relaxed text-obsidian/70">
          Boutiques, hospitality, and design-led wholesale. Share your lane — we respond with
          chronicles, MOQ, and compliance notes.
        </p>
        <a
          href="mailto:sarthak@karinama.com"
          className="mt-8 inline-block text-sm text-brass-dark border-b border-brass/40 pb-1"
        >
          sarthak@karinama.com
        </a>
        <Link
          href="/"
          className="mt-10 block text-[10px] uppercase tracking-[0.3em] text-obsidian/50 hover:text-obsidian"
        >
          ← Home
        </Link>
      </div>
      <TradeInquiryForm />
    </div>
  );
}