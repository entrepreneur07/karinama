import { CategoryShowcase } from '@/components/CategoryShowcase';
import { buildCategoryPageMetadata } from '@/lib/categoryPageSeo';
import { getCategory } from '@/lib/serverData';
import { notFound } from 'next/navigation';

export const revalidate = 300;

export async function generateMetadata() {
  return buildCategoryPageMetadata('kitchen');
}

export default async function KitchenPage() {
  try {
    const category = await getCategory('kitchen');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}