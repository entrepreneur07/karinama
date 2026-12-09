import { PolicyLayout } from '@/components/policy/PolicyLayout';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { supportEmail } from '@/lib/siteContact';

export const metadata = buildPageMetadata({
  title: 'Shipping',
  description: 'Pan-India delivery timelines and courier details for Karinama handcrafted orders.',
  path: '/shipping',
});

export default function ShippingPage() {
  return (
    <PolicyLayout title="Shipping across India" eyebrow="Policies">
      <p>
        Karinama ships handcrafted kitchen, dining, and home objects across India. Each piece is
        made or finished to order by artisan partners — your delivery window depends on the object
        and lane shown on the product page.
      </p>
      <h2 className="font-display text-2xl text-obsidian">Timelines</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Ready objects: dispatch within the lead time on the product (typically 2–6 weeks).</li>
        <li>Made-to-order metal and loom work: we confirm your slot when payment is received.</li>
        <li>You receive tracking by email or WhatsApp once the parcel leaves our Varanasi studio.</li>
      </ul>
      <h2 className="font-display text-2xl text-obsidian">Courier &amp; packaging</h2>
      <p>
        We use insured pan-India couriers. Metal and textile pieces are packed with artisan-grade
        cushioning; fragile décor is double-boxed. Shipping cost is calculated at checkout (or shared
        before payment for WhatsApp orders).
      </p>
      <h2 className="font-display text-2xl text-obsidian">International</h2>
      <p>
        This storefront is built for India D2C. For export and wholesale shipments, use{' '}
        <Link href="/trade" className="text-brass-dark underline-offset-4 hover:underline">
          Trade &amp; wholesale
        </Link>{' '}
        or email{' '}
        <a href={`mailto:${supportEmail()}`} className="text-brass-dark underline-offset-4 hover:underline">
          {supportEmail()}
        </a>
        .
      </p>
    </PolicyLayout>
  );
}