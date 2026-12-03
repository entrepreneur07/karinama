import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-obsidian text-kora/80 mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-brass tracking-[0.15em]">KARI · NAMA</p>
          <p className="mt-2 text-sm text-kora/60">कारी-नामा · Varanasi · Export studio</p>
          <p className="mt-6 text-sm leading-relaxed text-kora/70">
            Co-created with Uttar Pradesh artisans. Documented provenance for US, UK, and EU trade
            partners.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <p className="text-brass uppercase tracking-widest text-xs mb-4">Explore</p>
          <FooterLink href="/chronicles">Chronicles</FooterLink>
          <FooterLink href="/objects">Objects</FooterLink>
          <FooterLink href="/craft-process">Craft process</FooterLink>
          <FooterLink href="/trade">Trade &amp; wholesale</FooterLink>
        </div>
        <div className="text-sm">
          <p className="text-brass uppercase tracking-widest text-xs mb-4">Contact</p>
          <a href="mailto:sarthak@karinama.com" className="text-kora hover:text-brass transition-colors">
            sarthak@karinama.com
          </a>
          <p className="mt-4 text-kora/50 text-xs">BHU · Varanasi · India</p>
        </div>
      </div>
      <div className="border-t border-kora/10 py-6 text-center text-xs text-kora/40">
        © {new Date().getFullYear()} Karinama. Asset-light export atelier.
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div>
      <Link href={href} className="hover:text-brass transition-colors">
        {children}
      </Link>
    </div>
  );
}