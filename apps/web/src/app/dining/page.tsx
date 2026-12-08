import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getCategory } from '@/lib/serverData';

export const revalidate = 300;
import { notFound } from 'next/navigation';

export const metadata = { title: 'Dining' };

export default async function DiningPage() {
  try {
    const category = await getCategory('dining');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}