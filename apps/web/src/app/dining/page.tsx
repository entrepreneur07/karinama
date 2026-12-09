import { CategoryShowcase } from '@/components/CategoryShowcase';
import { buildCategoryPageMetadata } from '@/lib/categoryPageSeo';
import { getCategory } from '@/lib/serverData';
import { notFound } from 'next/navigation';

export const revalidate = 300;

export async function generateMetadata() {
  return buildCategoryPageMetadata('dining');
}

export default async function DiningPage() {
  try {
    const category = await getCategory('dining');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}