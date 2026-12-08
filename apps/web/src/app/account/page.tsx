import { redirect } from 'next/navigation';
import { UserRole } from '@prisma/client';
import * as userService from '@karinama/api/services/userService';
import { AccountProfileForm } from '@/components/account/AccountProfileForm';
import { auth } from '@/auth';

export const metadata = { title: 'Profile', robots: { index: false, follow: false } };

export default async function AccountProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  if (session.user.role === UserRole.ADMIN) {
    return (
      <p className="text-sm text-obsidian/70">
        You are signed in as studio admin. Open{' '}
        <a href="/admin" className="text-brass-dark underline-offset-2 hover:underline">
          Admin
        </a>{' '}
        for fulfillment. Customer profile is for shopper accounts only.
      </p>
    );
  }

  const user = await userService.getUserById(session.user.id);
  if (!user) redirect('/login');

  return (
    <section>
      <h2 className="font-display text-2xl text-obsidian">Profile</h2>
      <p className="mt-2 text-sm text-obsidian/60">
        Add your mobile to attach previous guest orders placed with the same number (COD or prepaid).
      </p>
      <div className="mt-8">
        <AccountProfileForm
          initial={{ email: user.email, name: user.name, phone: user.phone }}
        />
      </div>
    </section>
  );
}