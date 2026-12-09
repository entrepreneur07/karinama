import { CategoryShowcase } from '@/components/CategoryShowcase';
import { buildCategoryPageMetadata } from '@/lib/categoryPageSeo';
import { getCategory } from '@/lib/serverData';
import { notFound } from 'next/navigation';

export const revalidate = 300;

export async function generateMetadata() {
  return buildCategoryPageMetadata('home-decors');
}

export default async function HomeDecorsPage() {
  try {
    const category = await getCategory('home-decors');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}