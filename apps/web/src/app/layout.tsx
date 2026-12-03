import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: {
    default: 'Karinama — Chronicles of the Hand',
    template: '%s · Karinama',
  },
  description:
    'Kari-Nama documents Indian handicraft export objects co-created with Uttar Pradesh artisans — wood, brass, and textile chronicles for global trade.',
  metadataBase: new URL('https://karinama.com'),
  openGraph: {
    title: 'Karinama — Chronicles of the Hand',
    description: 'Export studio & chronicles from Varanasi, India.',
    siteName: 'Karinama',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}