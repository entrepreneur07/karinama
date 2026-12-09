import Image from 'next/image';
import Link from 'next/link';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';

type FooterProps = {
  /** Home landing: artisan photo + dark overlay */
  variant?: 'default' | 'immersive' | 'glass';
  backgroundImage?: string;
};

export function Footer({ variant = 'default', backgroundImage }: FooterProps) {
  const onDark = variant === 'immersive' || variant === 'default';
  const muted = onDark ? 'text-kora/60' : 'text-obsidian/55';
  const body = onDark ? 'text-kora/70' : 'text-obsidian/70';
  const link = onDark
    ? 'text-kora hover:text-brass transition-colors'
    : 'text-obsidian hover:text-brass-dark transition-colors';
  const faint = onDark ? 'text-kora/50' : 'text-obsidian/45';
  const copy = onDark ? 'text-kora/40' : 'text-obsidian/40';
  const divider = onDark ? 'border-kora/10' : 'border-obsidian/10';

  const inner = (
    <>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-3">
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
      <footer className="relative isolate text-kora/80">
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
          <div className="absolute inset-0 bg-obsidian/72 md:bg-obsidian/68" aria-hidden />
        </div>
        {inner}
      </footer>
    );
  }

  if (variant === 'glass') {
    return (
      <footer className="relative z-10 mt-auto border-t border-obsidian/12 bg-kora">
        {inner}
      </footer>
    );
  }

  return <footer className="bg-obsidian text-kora/80 mt-auto">{inner}</footer>;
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