import type { Metadata } from 'next';
import { Cormorant_Garamond, Source_Sans_3 } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { LayoutShell } from '@/components/LayoutShell';
import { AppSessionProvider } from '@/components/providers/AppSessionProvider';
import { SiteOrganizationJsonLd } from '@/components/SiteOrganizationJsonLd';
import { getSiteUrl } from '@/lib/siteUrl';
import { googleSiteVerificationMetadata } from '@/lib/seo';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

/** Humanist sans — strong numerals & small UI type (pairs with Cormorant for craft/luxury D2C). */
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    default: 'Karinama — Chronicles of the Hand',
    template: '%s · Karinama',
  },
  description:
    'Karinama — Indian handcrafted kitchen, dining, and home objects with documented artisan provenance.',
  metadataBase: new URL(siteUrl),
  ...googleSiteVerificationMetadata(),
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '32x32' }],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Karinama — Chronicles of the Hand',
    description: 'Artisan handicraft for Indian homes — and documented wholesale for global trade.',
    siteName: 'Karinama',
    type: 'website',
    images: [{ url: '/brand/karinama-logo.jpg', width: 1200, height: 630, alt: 'Karinama' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/brand/karinama-logo.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${sourceSans.variable}`}>
      <body className="font-sans flex min-h-screen flex-col bg-kora text-[1.0625rem] leading-[1.65] text-ink antialiased">
        <SiteOrganizationJsonLd />
        <AppSessionProvider>
          <LayoutShell>{children}</LayoutShell>
        </AppSessionProvider>
        <Analytics />
      </body>
    </html>
  );
}