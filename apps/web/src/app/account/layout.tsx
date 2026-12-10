import { AccountNav } from '@/components/account/AccountNav';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="texture-grain mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
      <div className="text-center sm:text-left">
        <ScriptAccent />
        <OrnamentRule className="mx-auto mt-4 max-w-[8rem] sm:mx-0" />
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.38em] text-brass">Your Karinama</p>
        <h1 className="mt-3 font-display text-4xl font-normal tracking-[0.04em] text-ink">Account</h1>
      </div>
      <div className="mt-10 border-b border-brass/12 pb-6">
        <AccountNav />
      </div>
      <div className="mt-10 surface-atelier p-6 sm:p-8">{children}</div>
    </div>
  );
}