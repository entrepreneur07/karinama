import Link from 'next/link';
import { Suspense } from 'react';
import { ConnectInquirySection } from '@/components/ConnectInquirySection';
import { supportEmail, supportPhoneDisplay, supportPhoneTel } from '@/lib/siteContact';

export const metadata = {
  title: 'Connect',
  description: 'Order handcrafted Karinama objects across India or enquire about bulk and wholesale programs.',
};

export default function ConnectPage() {
  const phone = supportPhoneDisplay();
  const tel = supportPhoneTel();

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