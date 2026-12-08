import { ShopCategoryPanels } from '@/components/ShopCategoryPanels';

export function ShopCategorySection() {
  return (
    <section
      id="shop"
      aria-label="Shop by category"
      className="min-h-[min(100svh,100dvh)] bg-obsidian scroll-mt-0"
    >
      <ShopCategoryPanels className="min-h-[min(100svh,100dvh)]" />
    </section>
  );
}