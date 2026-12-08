import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getCategory } from '@/lib/serverData';

export const revalidate = 300;
import { notFound } from 'next/navigation';

export const metadata = { title: 'Decor' };

export default async function HomeDecorsPage() {
  try {
    const category = await getCategory('home-decors');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}