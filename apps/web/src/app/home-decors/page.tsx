export const dynamic = 'force-dynamic';

import { CategoryShowcase } from '@/components/CategoryShowcase';
import { getCategory } from '@/lib/serverData';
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