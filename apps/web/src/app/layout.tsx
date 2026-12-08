import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { LayoutShell } from '@/components/LayoutShell';
import { SiteOrganizationJsonLd } from '@/components/SiteOrganizationJsonLd';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Karinama — Chronicles of the Hand',
    template: '%s · Karinama',
  },
  description:
    'Handcrafted kitchen, dining, and home objects from Indian artisans — delivered across India, with wholesale and export programs for trade partners.',
  metadataBase: new URL('https://www.karinama.com'),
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
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans flex min-h-screen flex-col bg-kora text-obsidian">
        <SiteOrganizationJsonLd />
        <LayoutShell>{children}</LayoutShell>
        <Analytics />
      </body>
    </html>
  );
}