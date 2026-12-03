import { TradeInquiryForm } from '@/components/TradeInquiryForm';

export const metadata = { title: 'Trade' };

export default function TradePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 grid lg:grid-cols-2 gap-16">
      <div>
        <p className="text-xs uppercase tracking-widest2 text-brass-dark">Wholesale</p>
        <h1 className="font-display text-5xl text-obsidian mt-2">Trade</h1>
        <p className="mt-4 text-obsidian/70 leading-relaxed">
          Karinama works with design-led boutiques, hospitality groups, and regional distributors in
          the US, UK, and EU. Share your category interest, target MOQ, and timeline — we respond with
          chronicle-led line sheets as objects move from development to available.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-obsidian/70">
          <li>FOB / CIF terms discussed per SKU</li>
          <li>Prototype and sampling windows before container programs</li>
          <li>Material declarations and photography for your PDPs</li>
        </ul>
      </div>
      <TradeInquiryForm />
    </div>
  );
}