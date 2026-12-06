import { ShopCategoryPanels } from '@/components/ShopCategoryPanels';

export function ShopCategorySection() {
  return (
    <section
      id="shop"
      aria-label="Shop by category"
      className="min-h-[100dvh] bg-obsidian scroll-mt-0"
    >
      <ShopCategoryPanels className="min-h-[100dvh]" />
    </section>
  );
}