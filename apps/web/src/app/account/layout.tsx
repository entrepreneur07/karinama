import { AccountNav } from '@/components/account/AccountNav';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl bg-kora px-6 py-14 md:py-20">
      <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">Your Karinama</p>
      <h1 className="mt-3 font-display text-4xl text-obsidian">Account</h1>
      <div className="mt-10">
        <AccountNav />
      </div>
      <div className="mt-10">{children}</div>
    </div>
  );
}