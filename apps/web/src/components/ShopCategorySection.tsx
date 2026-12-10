import { OrnamentRule } from '@/components/OrnamentRule';
import { ShopCategoryPanels } from '@/components/ShopCategoryPanels';

export function ShopCategorySection() {
  return (
    <section
      id="shop"
      aria-label="Shop by category"
      className="relative min-h-[min(100svh,100dvh)] scroll-mt-0 bg-void"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-black/70 to-transparent"
        aria-hidden
      />
      <div className="relative z-20 border-b border-brass/12 px-4 py-8 text-center sm:py-10">
        <p className="font-display text-lg tracking-[0.14em] text-brass">कारी-नामा</p>
        <OrnamentRule className="mx-auto mt-4 max-w-xs" variant="cream" />
        <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.38em] text-ink-muted">
          Kitchen · dining · decor
        </p>
      </div>
      <ShopCategoryPanels className="min-h-[calc(100svh-5.5rem)] min-h-[calc(100dvh-5.5rem)] md:min-h-[calc(100svh-6.5rem)]" />
    </section>
  );
}