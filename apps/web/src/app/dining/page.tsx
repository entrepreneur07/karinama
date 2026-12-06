export const dynamic = 'force-dynamic';

import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getCategory } from '@/lib/serverData';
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