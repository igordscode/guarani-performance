import type { Metadata } from 'next';
import { products } from '../../../lib/catalog';
import ProgramDetail from '../../../components/ProgramDetail';

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: `${product.name} | Guaraní Performance Lab`, description: product.description } : { title: 'Programa no encontrado' };
}
export default async function Program({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProgramDetail slug={slug} />;
}
