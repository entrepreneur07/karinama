export const dynamic = 'force-dynamic';

import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getCategory } from '@/lib/serverData';
import { notFound } from 'next/navigation';

export const metadata = { title: 'Kitchen' };

export default async function KitchenPage() {
  try {
    const category = await getCategory('kitchen');
    return <CategoryShowcase category={category} />;
  } catch {
    notFound();
  }
}