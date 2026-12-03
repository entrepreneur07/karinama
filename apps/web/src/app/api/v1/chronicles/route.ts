import * as chronicleService from '@karinama/api/services/chronicleService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

export async function GET() {
  try {
    const data = await chronicleService.listChronicles();
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}