import type { Metadata } from 'next';
import { products } from '../../../../lib/catalog';
import ProgramDetail from '../../../../components/ProgramDetail';

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: `${product.name} | Guaraní Performance Lab`, description: 'Programa de treinamento e conteúdo da Guaraní Performance Lab.' } : { title: 'Programa não encontrado' };
}
export default async function PortugueseProgram({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProgramDetail slug={slug} locale="pt-BR" />;
}
