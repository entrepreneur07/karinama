import Link from 'next/link';
import { Suspense } from 'react';
import { ConnectInquirySection } from '@/components/ConnectInquirySection';
import { InnerPageHero } from '@/components/InnerPageHero';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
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
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.journal}
        script="संपर्क"
        eyebrow="Connect"
        title="Orders & studio"
        description="Buy individual pieces for your home across India, or talk to us about bulk orders for boutiques, hospitality, and export programs."
      />
      <div className="texture-grain bg-kora">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:gap-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <div className="space-y-2 text-sm font-medium text-ink/85">
              <a href={`mailto:${supportEmail()}`} className="block text-brass underline-offset-4 hover:underline">
                {supportEmail()}
              </a>
              {phone && tel ? (
                <a href={`tel:+${tel}`} className="block text-brass underline-offset-4 hover:underline">
                  {phone}
                </a>
              ) : null}
              {whatsAppGeneral ? (
                <a
                  href={whatsAppGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-chip mt-4 inline-flex"
                >
                  Order on WhatsApp
                </a>
              ) : null}
            </div>
            <Link href="/" className="mt-10 inline-block text-[10px] uppercase tracking-[0.3em] text-ink/50 hover:text-brass">
              ← Home
            </Link>
          </div>
          <div className="surface-atelier p-6 sm:p-8">
            <Suspense fallback={<div className="skeleton-atelier h-96 w-full" />}>
              <ConnectInquirySection />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}