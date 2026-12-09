import { z } from 'zod';
import * as inquiryService from '@karinama/api/services/inquiryService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';

const inquirySchema = z.object({
  type: z.enum(['trade', 'artisan', 'general']).default('trade'),
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  message: z.string().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'inquiries', 10, 60_000);
    const body = inquirySchema.parse(await request.json());
    const data = await inquiryService.createInquiry(body);
    return jsonData({ id: data.id, ok: true }, 201);
  } catch (err) {
    return handleRouteError(err);
  }
}