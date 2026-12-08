import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import * as userService from '@karinama/api/services/userService';
import { handleRouteError, jsonData, requireCustomer } from '@/lib/apiRoute';

const patchSchema = z.object({
  name: z.string().min(2).max(120).optional(),
  phone: z.string().min(10).max(20).optional(),
});

export async function GET() {
  const authResult = await requireCustomer();
  if (authResult instanceof Response) return authResult;
  try {
    const user = await userService.getUserById(authResult.userId);
    if (!user) {
      throw new AppError('Profile not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
    }
    return jsonData({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      image: user.image,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function PATCH(request: Request) {
  const authResult = await requireCustomer();
  if (authResult instanceof Response) return authResult;
  try {
    const body = patchSchema.parse(await request.json());
    const user = await userService.updateCustomerProfile(authResult.userId, body);
    return jsonData({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      image: user.image,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}