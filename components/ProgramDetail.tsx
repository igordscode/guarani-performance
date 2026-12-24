import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, priceLabel } from '../lib/catalog';
import { commerce } from '../lib/commerce';
import { programWhatsAppLink } from '../lib/whatsapp';
import { isOnboardingSlug } from '../lib/onboarding';
import type { CSSProperties } from 'react';
import { damAssets } from '../lib/dam-assets';

type Locale = 'es-PY' | 'pt-BR';
const copy: Record<string, { audience: string; format: string; topics: string[]; audiencePt: string; formatPt: string; topicsPt: string[] }> = {
  'padel-program': { audience: 'Jugadores recreativos adultos con experiencia básica de entrenamiento.', format: '4 semanas · 12 sesiones', topics: ['Calendario de entrenamiento','Fuerza y estabilidad','Desplazamiento lateral y desaceleración','Registro de sesiones y recuperación'], audiencePt: 'Jogadores recreativos adultos com experiência básica de treinamento.', formatPt: '4 semanas · 12 sessões', topicsPt: ['Calendário de treinamento', 'Força e estabilidade', 'Deslocamento lateral e desaceleração', 'Registro de sessões e recuperação'] },
  'padel-personalized': { audience: 'Jugadores que necesitan adaptar su entrenamiento a su contexto.', format: '4 semanas · evaluación inicial y final', topics: ['Evaluación inicial','Planificación individual','Adaptación al calendario de partidos','Revisión final'], audiencePt: 'Jogadores que precisam adaptar o treinamento ao seu contexto.', formatPt: '4 semanas · avaliação inicial e final', topicsPt: ['Avaliação inicial', 'Planejamento individual', 'Adaptação ao calendário de partidas', 'Revisão final'] },
  'padel-coaching': { audience: 'Jugadores que buscan acompañamiento continuo.', format: 'Acompañamiento mensual', topics: ['Evaluación inicial','Planificación individual','Seguimiento semanal','Ajustes según evolución'], audiencePt: 'Jogadores que buscam acompanhamento contínuo.', formatPt: 'Acompanhamento mensal', topicsPt: ['Avaliação inicial', 'Planejamento individual', 'Acompanhamento semanal', 'Ajustes de acordo com a evolução'] },
  'full-body': { audience: 'Adultos que buscan organizar su entrenamiento de fuerza.', format: '4 semanas · 12 sesiones', topics: ['Entrenamiento de cuerpo completo','Técnica y progresión','Calendario de sesiones','Registro de entrenamiento'], audiencePt: 'Adultos que querem organizar o treinamento de força.', formatPt: '4 semanas · 12 sessões', topicsPt: ['Treinamento de corpo inteiro', 'Técnica e progressão', 'Calendário de sessões', 'Registro do treinamento'] },
  'upper-lower': { audience: 'Adultos con experiencia básica que pueden entrenar cuatro días por semana.', format: '4 semanas · 16 sesiones', topics: ['División tren superior e inferior','Progresión de cargas','Organización semanal','Registro de entrenamiento'], audiencePt: 'Adultos com experiência básica que podem treinar quatro dias por semana.', formatPt: '4 semanas · 16 sessões', topicsPt: ['Divisão entre membros superiores e inferiores', 'Progressão de cargas', 'Organização semanal', 'Registro do treinamento'] },
  nutrition: { audience: 'Personas interesadas en los fundamentos de nutrición deportiva.', format: 'Guía educativa en preparación', topics: ['Energía y macronutrientes','Alimentación alrededor del entrenamiento','Hidratación','Límites de la orientación general'], audiencePt: 'Pessoas interessadas nos fundamentos da nutrição esportiva.', formatPt: 'Guia educativo em preparação', topicsPt: ['Energia e macronutrientes', 'Alimentação antes e depois do treino', 'Hidratação', 'Limites das orientações gerais'] },
  supplements: { audience: 'Personas que quieren comprender la evidencia sobre suplementación.', format: 'Guía educativa en preparación', topics: ['Evidencia y calidad','Riesgos e interacciones','Lectura crítica de afirmaciones','Cuándo consultar a un profesional'], audiencePt: 'Pessoas que querem compreender as evidências sobre suplementação.', formatPt: 'Guia educativo em preparação', topicsPt: ['Evidências e qualidade', 'Riscos e interações', 'Leitura crítica de afirmações', 'Quando consultar um profissional'] },
  'match-day': { audience: 'Jugadores recreativos que quieren organizar su día de partido.', format: 'Guía educativa en preparación', topics: ['Preparación previa','Calentamiento','Hidratación','Recuperación'], audiencePt: 'Jogadores recreativos que querem organizar o dia da partida.', formatPt: 'Guia educativo em preparação', topicsPt: ['Preparação prévia', 'Aquecimento', 'Hidratação', 'Recuperação'] },
};

export default function ProgramDetail({ slug, locale = 'es-PY' }: { slug: string; locale?: Locale }) {
  const pt = locale === 'pt-BR';
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const details = copy[slug];
  if (!details) notFound();
  const offer = commerce(product.slug);
  // Pádel já está à venda: Program pela Hotmart, os demais planos pelo WhatsApp.
  const onSale = product.category === 'padel';
  const isPadelProgram = product.slug === 'padel-program';
  const categoryName = product.category === 'gym' ? (pt ? 'Gym' : 'Gym') : product.category === 'academy' ? 'Academy' : 'Padel';
  const contactUrl = programWhatsAppLink(product.name, priceLabel(product, locale), categoryName, locale);
  const productDescriptionPt: Record<string, string> = {
    'padel-program':'Programa estruturado de quatro semanas.',
    'padel-personalized':'Quatro semanas com avaliação e planejamento individual.',
    'padel-coaching':'Acompanhamento semanal e ajustes no treinamento.',
    'full-body':'Quatro semanas, três sessões por semana.',
    'upper-lower':'Quatro semanas, quatro sessões por semana.',
    nutrition:'Educação sobre alimentação e desempenho.',
    supplements:'Fundamentos, evidências e segurança.',
    'match-day':'Preparação e recuperação para o dia da partida.',
  };
  return <main>
    <section className={`hero product-hero${isPadelProgram ? ' product-hero-padel-program' : ''}`} data-asset-id={isPadelProgram ? damAssets.padel.productPresentation.id : undefined} style={isPadelProgram ? { '--product-image': `url('${damAssets.padel.productPresentation.src}')` } as CSSProperties : undefined}><p className="eyebrow">{pt ? (product.category === 'padel' ? 'PÁDEL' : product.category.toUpperCase()) : product.category.toUpperCase()} / PROGRAMA</p><h1>{product.name}</h1><p>{pt ? productDescriptionPt[product.slug] : product.description}</p><span className="format">{pt ? details.formatPt : details.format}</span></section>
    <section className="section product-layout"><article><p className="eyebrow">01 / {pt ? 'O PROGRAMA' : 'EL PROGRAMA'}</p><h2>{pt ? 'Treinamento com intenção.' : 'Entrenamiento con intención.'}</h2><p>{pt ? details.audiencePt : details.audience}</p><h3>{onSale ? (pt ? 'O que inclui' : 'Qué incluye') : pt ? 'Conteúdo previsto' : 'Contenido previsto'}</h3><ul className="feature-list">{(pt ? details.topicsPt : details.topics).map((topic) => <li key={topic}>{topic}</li>)}</ul><p>{onSale ? (pt ? 'Os materiais educativos não substituem uma avaliação profissional nem uma prescrição individual.' : 'Los materiales educativos no sustituyen una evaluación profesional ni una prescripción individual.') : pt ? 'O conteúdo depende de revisão antes da publicação. Os materiais educativos não substituem uma avaliação profissional nem uma prescrição individual.' : 'El contenido está sujeto a revisión antes de su publicación. Los materiales educativos no sustituyen una evaluación profesional ni una prescripción individual.'}</p></article>
      <aside className="purchase-panel"><p className="eyebrow">{pt ? 'DISPONIBILIDADE' : 'DISPONIBILIDAD'}</p><h3>{priceLabel(product, locale)}</h3><p>{pt ? details.formatPt : details.format}</p>{offer.checkout && <a className="cta" data-commerce-event="checkout_click" data-product={product.slug} href={offer.checkout}>{pt ? 'Comprar online' : 'Comprar online'}</a>}<a className="button button-whatsapp" data-commerce-event="whatsapp_click" data-product={product.slug} href={contactUrl} target="_blank" rel="noreferrer">{pt ? 'Consultar pelo WhatsApp' : 'Consultar por WhatsApp'}</a>{!offer.available && <p>{onSale ? (pt ? 'Este plano é contratado pelo WhatsApp.' : 'Este plan se contrata por WhatsApp.') : pt ? 'Em preparação. O link abre uma consulta de disponibilidade; a contratação e a cobrança online ainda não estão habilitadas.' : 'En preparación. El enlace abre una consulta de disponibilidad; la compra y el cobro online todavía no están habilitados.'}</p>}{isOnboardingSlug(product.slug) && <p><Link href={`${pt ? '/pt-br' : ''}/experiencia/${product.slug}`}>{pt ? 'Veja como funciona a experiência' : 'Ver cómo funciona la experiencia'}</Link></p>}<Link href={`${pt ? '/pt-br' : ''}/${product.category}`}>{pt ? 'Explorar outros programas' : 'Explorar otros programas'}</Link></aside>
    </section>
  </main>;
}
