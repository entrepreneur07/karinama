import Link from 'next/link';
import { PolicyLayout } from '@/components/policy/PolicyLayout';
import { buildPageMetadata } from '@/lib/seo';
import { supportEmail } from '@/lib/siteContact';

export const metadata = buildPageMetadata({
  title: 'Returns & exchanges',
  description: 'Returns, damage claims, and exchange policy for Karinama artisan orders in India.',
  path: '/returns',
});

export default function ReturnsPage() {
  return (
    <PolicyLayout title="Returns & exchanges" eyebrow="Policies">
      <p>
        We stand behind documented artisan workmanship. Because many Karinama objects are
        made-to-order, returns follow the policy below — aligned with how trusted Indian craft
        brands handle bespoke pieces.
      </p>
      <h2 className="font-display text-2xl text-obsidian">Damaged or wrong item</h2>
      <p>
        If your order arrives damaged or not as described, contact us within{' '}
        <strong className="font-semibold text-obsidian">48 hours</strong> of delivery with photos and
        video of the unboxing. We will replace, repair, or refund as appropriate.
      </p>
      <h2 className="font-display text-2xl text-obsidian">Made-to-order pieces</h2>
      <p>
        Custom loom slots, hammered metal, and turned wood objects are prepared after you pay. These
        are generally <strong className="font-semibold text-obsidian">not returnable</strong> unless
        there is a material defect or our documentation error. Natural patina on brass, variation in
        handloom weave, and artisan tolerances are part of the craft — not defects.
      </p>
      <h2 className="font-display text-2xl text-obsidian">How to start a claim</h2>
      <p>
        Email{' '}
        <a href={`mailto:${supportEmail()}`} className="text-brass-dark underline-offset-4 hover:underline">
          {supportEmail()}
        </a>{' '}
        with your order ID / payment reference and photos. For quick help, use{' '}
        <Link href="/connect" className="text-brass-dark underline-offset-4 hover:underline">
          Connect
        </Link>
        .
      </p>
    </PolicyLayout>
  );
}