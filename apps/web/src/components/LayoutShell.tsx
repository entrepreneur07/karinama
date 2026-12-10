'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { TrustStrip } from '@/components/TrustStrip';
import {
  immersiveFooterBackground,
  isCategoryRoute,
  isOverlayHeaderRoute,
  isProductRoute,
  overlayToneForPath,
} from '@/lib/layoutMode';

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const immersiveHome = pathname === '/';
  const productRoute = isProductRoute(pathname);
  const overlayHeader = isOverlayHeaderRoute(pathname);
  const immersiveFooter = productRoute || isCategoryRoute(pathname);
  const footerBg = immersiveFooterBackground(pathname);

  return (
    <div
      className={
        immersiveHome
          ? 'min-h-screen overflow-x-clip'
          : 'relative flex min-h-screen flex-col overflow-x-clip bg-kora text-ink antialiased texture-grain'
      }
    >
      {!immersiveHome && (
        <Header
          variant={overlayHeader ? 'overlay' : 'solid'}
          overlayTone={overlayToneForPath(pathname)}
        />
      )}
      <main className={immersiveHome ? '' : 'relative z-0 flex-1'}>{children}</main>
      {!immersiveHome && <TrustStrip />}
      {!immersiveHome && (
        <Footer
          variant={immersiveFooter ? 'immersive' : 'glass'}
          backgroundImage={footerBg}
        />
      )}
    </div>
  );
}