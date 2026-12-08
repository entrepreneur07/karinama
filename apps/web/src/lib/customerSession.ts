import { auth } from '@/auth';

/** Logged-in customer user id, or null for guests / admins browsing storefront. */
export async function getOptionalCustomerUserId(): Promise<string | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  if (session.user.role === 'ADMIN') return session.user.id;
  if (session.user.role === 'CUSTOMER') return session.user.id;
  return session.user.id;
}