import * as artistService from '@karinama/api/services/artistService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

type Props = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Props) {
  try {
    const { slug } = await params;
    const data = await artistService.getArtistBySlug(slug);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}