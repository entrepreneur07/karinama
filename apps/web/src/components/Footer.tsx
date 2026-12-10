import Image from 'next/image';
import Link from 'next/link';
import { OrnamentRule } from '@/components/OrnamentRule';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';

type FooterProps = {
  /** Home landing: artisan photo + dark overlay */
  variant?: 'default' | 'immersive' | 'glass';
  backgroundImage?: string;
};

export function Footer({ variant = 'default', backgroundImage }: FooterProps) {
  const muted = 'text-ink-muted';
  const body = 'text-ink/85';
  const link = 'text-brass-light hover:text-brass transition-colors';
  const faint = 'text-ink/50';
  const copy = 'text-ink/45';
  const divider = 'border-brass/15';

  const inner = (
    <>
      <OrnamentRule className="mx-auto max-w-md px-4 pt-12 sm:pt-14" variant="gold" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-brass tracking-[0.15em]">KARINAMA</p>
          <p className={`mt-2 text-sm ${muted}`}>कारी-नामा · Varanasi · Handcraft atelier</p>
          <p className={`mt-6 text-sm leading-relaxed ${body}`}>
            Handcrafted kitchen, dining, and home objects — co-created with Uttar Pradesh artisans,
            delivered across India. Wholesale and export programs for trade partners.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <p className="text-brass uppercase tracking-widest text-xs mb-4">Explore</p>
          <FooterLink href="/kitchen" linkClass={link}>
            Kitchen
          </FooterLink>
          <FooterLink href="/dining" linkClass={link}>
            Dining
          </FooterLink>
          <FooterLink href="/home-decors" linkClass={link}>
            Decor
          </FooterLink>
          <FooterLink href="/artists" linkClass={link}>
            Artists
          </FooterLink>
          <FooterLink href="/objects" linkClass={link}>
            Objects
          </FooterLink>
          <FooterLink href="/blogs" linkClass={link}>
            Blogs
          </FooterLink>
          <FooterLink href="/craft-process" linkClass={link}>
            Craft process
          </FooterLink>
          <FooterLink href="/trade" linkClass={link}>
            Trade &amp; wholesale
          </FooterLink>
          <FooterLink href="/orders/track" linkClass={link}>
            Track order
          </FooterLink>
          <FooterLink href="/shipping" linkClass={link}>
            Shipping
          </FooterLink>
          <FooterLink href="/returns" linkClass={link}>
            Returns
          </FooterLink>
        </div>
        <div className="text-sm">
          <p className="text-brass uppercase tracking-widest text-xs mb-4">Contact</p>
          <a href="mailto:sarthak@karinama.com" className={link}>
            sarthak@karinama.com
          </a>
          <p className={`mt-4 text-xs ${faint}`}>BHU · Varanasi · India</p>
        </div>
      </div>
      <div className={`border-t ${divider} py-6 text-center text-xs ${copy}`}>
        © {new Date().getFullYear()} Karinama. Artisan objects for Indian homes and global trade.
      </div>
    </>
  );

  if (variant === 'immersive') {
    const bg = backgroundImage ?? '/brand/footer-artisan-bg.jpg';
    return (
      <footer className="relative isolate text-ink/90">
        <div className="absolute inset-0 -z-10">
          <Image
            src={bg}
            alt=""
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-void/72 md:bg-void/68" aria-hidden />
        </div>
        {inner}
      </footer>
    );
  }

  if (variant === 'glass') {
    return (
      <footer className="relative z-10 mt-auto border-t border-brass/12 bg-kora">
        {inner}
      </footer>
    );
  }

  return <footer className="bg-kora-dark text-ink/90 mt-auto border-t border-brass/15">{inner}</footer>;
}

function FooterLink({
  href,
  linkClass,
  children,
}: {
  href: string;
  linkClass: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    </div>
  );
}