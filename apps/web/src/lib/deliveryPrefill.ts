import { UserRole } from '@prisma/client';
import * as userService from '@karinama/api/services/userService';
import type { DeliveryPrefill } from '@/components/checkout/DeliveryDetailsFields';
import { auth } from '@/auth';

/** Prefill checkout forms for signed-in customers (Google email + saved profile). */
export async function getDeliveryPrefillForSession(): Promise<DeliveryPrefill | undefined> {
  try {
    const session = await auth();
    if (!session?.user?.id || session.user.role === UserRole.ADMIN) return undefined;

    const user = await userService.getUserById(session.user.id);
    if (!user) return undefined;

    return {
      customerName: user.name ?? undefined,
      customerPhone: user.phone ?? undefined,
      customerEmail: user.email,
    };
  } catch {
    return undefined;
  }
}