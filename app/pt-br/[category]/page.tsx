import { notFound } from 'next/navigation';
import CategoryLanding from '../../../components/CategoryLanding';

const categories = ['gym', 'combat', 'academy'] as const;
export function generateStaticParams() { return categories.map((category) => ({ category })); }
export default async function PortugueseCategory({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!categories.includes(category as (typeof categories)[number])) notFound();
  return <CategoryLanding category={category as (typeof categories)[number]} locale="pt-BR" />;
}
