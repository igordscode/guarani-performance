import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Guaraní Performance Lab', template: '%s | Guaraní Performance Lab' },
  description: 'Treinamento, ciência e desempenho. Preparação física para seu esporte e seus objetivos.',
  alternates: { languages: { 'es-PY': '/', 'pt-BR': '/pt-br' } },
};

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <div lang="pt-BR">{children}</div>;
}
