import * as artistService from '@karinama/api/services/artistService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

export async function GET() {
  try {
    const data = await artistService.listArtists();
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}