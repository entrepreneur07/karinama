import Link from 'next/link';
import { Suspense } from 'react';
import { ConnectInquirySection } from '@/components/ConnectInquirySection';
import {
  supportEmail,
  supportPhoneDisplay,
  supportPhoneTel,
  whatsAppBuyUrl,
} from '@/lib/siteContact';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Connect',
  description:
    'Contact Karinama — WhatsApp, phone, and email for orders across India, custom enquiries, bulk buying, and hospitality or boutique trade programs.',
  path: '/connect',
});

export default function ConnectPage() {
  const phone = supportPhoneDisplay();
  const tel = supportPhoneTel();
  const whatsAppGeneral = whatsAppBuyUrl({
    name: 'Karinama catalog',
    slug: 'objects',
  });

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:gap-16 sm:px-6 sm:py-20 md:py-28 lg:grid-cols-2">
      <div>
        <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Connect</p>
        <h1 className="mt-4 font-display text-4xl text-obsidian md:text-5xl">Orders &amp; studio</h1>
        <p className="mt-6 text-lg leading-relaxed text-obsidian/70">
          Buy individual pieces for your home across India, or talk to us about bulk orders for boutiques,
          hospitality, and export programs.
        </p>
        <div className="mt-8 space-y-2 text-sm font-medium text-obsidian/80">
          <a
            href={`mailto:${supportEmail()}`}
            className="block text-brass-dark underline-offset-4 hover:underline"
          >
            {supportEmail()}
          </a>
          {phone && tel ? (
            <a href={`tel:+${tel}`} className="block text-brass-dark underline-offset-4 hover:underline">
              {phone}
            </a>
          ) : null}
          {whatsAppGeneral ? (
            <a
              href={whatsAppGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex border border-brass/40 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-brass-dark hover:bg-brass/10"
            >
              Order on WhatsApp
            </a>
          ) : null}
        </div>
        <Link
          href="/"
          className="mt-10 block text-[10px] uppercase tracking-[0.3em] text-obsidian/50 hover:text-obsidian"
        >
          ← Home
        </Link>
      </div>
      <Suspense fallback={<div className="h-96 animate-pulse bg-kora-dark" />}>
        <ConnectInquirySection />
      </Suspense>
    </div>
  );
}