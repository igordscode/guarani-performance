import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import OnboardingPreview from '../../../../components/OnboardingPreview';
import { onboardingSlugs, isOnboardingSlug, onboardingProduct } from '../../../../lib/onboarding';

export function generateStaticParams() { return onboardingSlugs.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: isOnboardingSlug(slug) ? `${onboardingProduct(slug).name} | Prévia` : 'Experiência não encontrada', robots: { index: false, follow: true } };
}
export default async function PortugueseExperience({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isOnboardingSlug(slug)) notFound();
  return <OnboardingPreview slug={slug} locale="pt-BR" />;
}
