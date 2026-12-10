import { InnerPageHero } from '@/components/InnerPageHero';
import { TradeInquiryForm } from '@/components/TradeInquiryForm';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Trade',
  description:
    'Wholesale and export for boutiques, hotels, and distributors — documented Indian handicraft, MOQs, FOB/CIF terms, line sheets, and Karinama artisan chronicles.',
  path: '/trade',
});

export default function TradePage() {
  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.decor}
        script="व्यापार"
        eyebrow="Wholesale"
        title="Trade"
        description="Karinama works with design-led boutiques, hospitality groups, and regional distributors in the US, UK, and EU."
      />
      <div className="texture-grain bg-kora">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:gap-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <h2 id="trade-terms" className="sr-only">
            Trade terms
          </h2>
          <ul className="space-y-4 text-base leading-[1.75] text-ink/85">
            <li className="surface-atelier p-5">FOB / CIF terms discussed per SKU</li>
            <li className="surface-atelier p-5">Prototype and sampling windows before container programs</li>
            <li className="surface-atelier p-5">Material declarations and photography for your PDPs</li>
            <li className="surface-atelier p-5">
              Chronicle-led line sheets as objects move from development to available
            </li>
          </ul>
          <div className="surface-atelier p-6 sm:p-8">
            <TradeInquiryForm />
          </div>
        </div>
      </div>
    </>
  );
}