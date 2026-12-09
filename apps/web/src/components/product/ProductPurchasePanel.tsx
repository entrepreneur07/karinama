import Link from 'next/link';
import type { Product } from '@/lib/api';
import { BuyNowButton } from '@/components/product/BuyNowButton';
import { CodOrderForm } from '@/components/product/CodOrderForm';
import type { DeliveryPrefill } from '@/components/checkout/DeliveryDetailsFields';
import {
  bulkOrderMailto,
  supportEmail,
  supportPhoneDisplay,
  supportPhoneTel,
  whatsAppBuyUrl,
} from '@/lib/siteContact';
import { formatInr, statusLabel } from '@/lib/format';
import {
  typeBodySm,
  typeDisplayPriceLg,
  typeLabel,
} from '@/lib/typography';

type Props = {
  product: Product;
  razorpayEnabled: boolean;
  deliveryPrefill?: DeliveryPrefill;
};

const razorpayTestMode =
  typeof process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID === 'string' &&
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID.startsWith('rzp_test_');

export function ProductPurchasePanel({ product, razorpayEnabled, deliveryPrefill }: Props) {
  const canBuy = product.status === 'AVAILABLE';
  const inr = formatInr(product.priceInrPaise);
  const whatsAppFallbackUrl = whatsAppBuyUrl({
    name: product.name,
    slug: product.slug,
    priceInrPaise: product.priceInrPaise,
  });
  const phone = supportPhoneDisplay();
  const tel = supportPhoneTel();

  return (
    <div className="mt-10 space-y-8">
      <section className="rounded-sm border border-obsidian/12 bg-kora-dark p-4 sm:p-6 md:p-8">
        <p className={typeLabel}>Buy in India</p>
        {inr ? (
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className={typeDisplayPriceLg}>{inr}</span>
            <span className={`${typeBodySm} text-obsidian/55`}>MRP (incl. GST)</span>
          </p>
        ) : (
          <p className={`mt-4 ${typeBodySm}`}>
            Price on request —{' '}
            <Link href="/connect" className="text-brass-dark underline-offset-2 hover:underline">
              contact us
            </Link>{' '}
            to buy this piece in India.
          </p>
        )}
        <p className={`mt-2 ${typeBodySm}`}>
          {statusLabel(product.status)}
          {product.leadTimeNote ? ` · ${product.leadTimeNote}` : null}
        </p>

        <div className="mt-8">
          <BuyNowButton
            product={product}
            razorpayEnabled={razorpayEnabled}
            whatsAppFallbackUrl={whatsAppFallbackUrl}
            deliveryPrefill={deliveryPrefill}
          />
          <CodOrderForm product={product} deliveryPrefill={deliveryPrefill} />
          {razorpayEnabled && razorpayTestMode ? (
            <p className="mt-4 text-xs leading-relaxed text-obsidian/60">
              Razorpay test mode: wallet apps often reject the checkout QR (“invalid UPI ID”). In the
              Razorpay window choose UPI and enter{' '}
              <code className="text-[11px] text-obsidian/80">success@razorpay</code>, or use a{' '}
              <a
                href="https://razorpay.com/docs/payments/payments/test-card-upi-details/"
                className="text-brass-dark underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                test card
              </a>
              . Real QR/UPI works after live keys and KYC on Razorpay.
            </p>
          ) : null}
        </div>

        <ul className={`mt-6 space-y-1.5 ${typeBodySm}`}>
          <li>Pan-India insured courier · artisan packing</li>
          <li>Maker and cluster details on every chronicle pack</li>
          {canBuy && razorpayEnabled ? (
            <li>Checkout via Razorpay — UPI, cards, netbanking</li>
          ) : null}
          {canBuy ? <li>Cash on delivery (COD) — pan-India</li> : null}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-obsidian/60">
          {!razorpayEnabled
            ? 'Prefer to pay after we confirm your order? Use WhatsApp or the form below.'
            : null}{' '}
          See{' '}
          <Link href="/shipping" className="text-brass-dark underline-offset-2 hover:underline">
            Shipping
          </Link>{' '}
          and{' '}
          <Link href="/returns" className="text-brass-dark underline-offset-2 hover:underline">
            Returns
          </Link>
          .
        </p>
      </section>

      <section className="rounded-sm border border-brass/25 bg-kora p-4 sm:p-6 md:p-8">
        <p className={typeLabel}>Bulk &amp; wholesale</p>
        <p className={`mt-4 ${typeBodySm} leading-relaxed text-obsidian/85`}>
          Boutiques, hotels, corporate gifting, and export programs — share MOQ, timeline, and delivery
          city. We respond with line sheets and artisan documentation.
        </p>
        <ul className={`mt-6 space-y-3 ${typeBodySm} text-obsidian/88`}>
          <li>
            <a href={`mailto:${supportEmail()}`} className="text-brass-dark underline-offset-4 hover:underline">
              {supportEmail()}
            </a>
          </li>
          {phone && tel ? (
            <li>
              <a href={`tel:+${tel}`} className="text-brass-dark underline-offset-4 hover:underline">
                {phone}
              </a>
            </li>
          ) : null}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={bulkOrderMailto({ name: product.name, slug: product.slug })}
            className="inline-flex w-full items-center justify-center border border-brass/50 px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-brass-dark transition-colors hover:border-brass hover:bg-brass/10 sm:w-auto sm:px-6 sm:tracking-[0.3em]"
          >
            Email bulk enquiry
          </a>
          <Link
            href={`/trade?object=${product.slug}`}
            className="inline-flex w-full items-center justify-center border border-obsidian/15 px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian/75 transition-colors hover:border-obsidian/30 sm:w-auto sm:px-6 sm:tracking-[0.3em]"
          >
            Trade &amp; wholesale page →
          </Link>
        </div>
      </section>
    </div>
  );
}