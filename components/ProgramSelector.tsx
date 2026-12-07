'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { trackCommerce } from './CommerceTelemetry';
import { products, priceLabel } from '../lib/catalog';
import { programWhatsAppLink } from '../lib/whatsapp';

const questions = [
  { title: '¿Qué querés mejorar?', options: ['Preparación física para pádel', 'Fuerza y estabilidad', 'Organización del entrenamiento'] },
  { title: '¿Cuál es tu experiencia?', options: ['Estoy empezando', 'Tengo experiencia básica', 'Entreno regularmente'] },
  { title: '¿Cuántos días podés entrenar por semana?', options: ['1–2 días', '3 días', '4 o más días'] },
  { title: '¿Cómo preferís entrenar?', options: ['Por mi cuenta', 'Con un plan individual', 'Con seguimiento semanal'] },
  { title: '¿Necesitás adaptar el plan a tu rutina?', options: ['No necesariamente', 'Sí, a mis horarios y recursos'] },
  { title: '¿Qué inversión te resulta cómoda?', options: ['Hasta Gs. 97.000', 'Hasta Gs. 197.000', 'Gs. 350.000 mensuales', 'Prefiero evaluar opciones'] },
];

export default function ProgramSelector({ locale = 'es-PY' }: { locale?: 'es-PY' | 'pt-BR' }) {
  const pt = locale === 'pt-BR';
  const questionsPt = [
    { title: 'O que você quer melhorar?', options: ['Preparação física para pádel', 'Força e estabilidade', 'Organização do treinamento'] },
    { title: 'Qual é sua experiência?', options: ['Estou começando', 'Tenho experiência básica', 'Treino regularmente'] },
    { title: 'Quantos dias você pode treinar por semana?', options: ['1–2 dias', '3 dias', '4 dias ou mais'] },
    { title: 'Como prefere treinar?', options: ['Por conta própria', 'Com um plano individual', 'Com acompanhamento semanal'] },
    { title: 'Precisa adaptar o plano à sua rotina?', options: ['Não necessariamente', 'Sim, aos meus horários e recursos'] },
    { title: 'Qual investimento cabe melhor para você?', options: ['Até Gs. 97.000', 'Até Gs. 197.000', 'Gs. 350.000 mensais', 'Prefiro avaliar as opções'] },
  ];
  const activeQuestions = pt ? questionsPt : questions;
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === activeQuestions.length;
  const needsReview = answers[1] === 0 || answers[2] === 0;
  const tier = answers[3] === 2 ? 2 : answers[3] === 1 || answers[4] === 1 || needsReview ? 1 : 0;
  const budget = answers[5] === 3 ? 3 : answers[5];
  const product = products.find((item) => item.slug === ['padel-program', 'padel-personalized', 'padel-coaching'][tier]) ?? products[0];
  const shownProductName = product ? product.name : '';
  const mismatch = done && tier > budget;

  useEffect(() => {
    if (done) trackCommerce('recommendation_complete', { product: product.slug });
  }, [done, product.slug]);

  return (
    <section id="selector" className="program-selector" aria-labelledby="selector-title">
      <div className="selector-card">
        <div className="selector-card-top"><span>{pt ? 'ORIENTAÇÃO INICIAL' : 'ORIENTACIÓN INICIAL'}</span><span>{done ? (pt ? 'PRONTO' : 'LISTO') : `${String(step + 1).padStart(2, '0')} / 06`}</span></div>
        <progress value={step} max={activeQuestions.length} aria-label={pt ? `Progresso: ${step} de ${activeQuestions.length} perguntas` : `Progreso: ${step} de ${activeQuestions.length} preguntas`} />
        {!done ? (
          <div className="selector-question" key={step}>
            <p className="selector-counter">{pt ? 'PERGUNTA' : 'PREGUNTA'} {String(step + 1).padStart(2, '0')} {pt ? 'DE' : 'DE'} 06</p>
            <h3 id="selector-title">{activeQuestions[step].title}</h3>
            <div className="selector-answers" role="group" aria-labelledby="selector-title">
              {activeQuestions[step].options.map((option, index) => (
                <button className="selector-answer" type="button" key={option} onClick={() => setAnswers((current) => [...current, index])}>
                  <span>{option}</span>
                </button>
              ))}
            </div>
            <div className="selector-controls">{step > 0 ? <button type="button" className="selector-back" onClick={() => setAnswers((current) => current.slice(0, -1))}>{pt ? 'Voltar' : 'Volver'}</button> : <span>{pt ? 'Leva menos de um minuto.' : 'Te toma menos de un minuto.'}</span>}<span>{pt ? 'Sua resposta é processada somente nesta página.' : 'Tu respuesta se procesa solo en esta página.'}</span></div>
          </div>
        ) : (
          <div className="selector-result" aria-live="polite">
            <p className="selector-counter">{pt ? (mismatch ? 'OPÇÃO PARA AVALIAR' : 'UMA OPÇÃO PARA CONHECER') : (mismatch ? 'OPCIÓN A EVALUAR' : 'UNA OPCIÓN PARA CONOCER')}</p>
            <h3 id="selector-title">{shownProductName}</h3>
            <p className="selector-result-price">{priceLabel(product, locale)}</p>
            <p>{pt ? (tier === 2 ? 'Você prefere acompanhamento semanal e ajustes durante o ciclo.' : tier === 1 ? 'Sua preferência aponta para um planejamento individual.' : 'Você busca autonomia e uma estrutura para organizar suas sessões.') : (tier === 2 ? 'Preferís seguimiento semanal y ajustes durante el ciclo.' : tier === 1 ? 'Tu preferencia apunta a revisar una planificación individual.' : 'Buscás autonomía y una estructura para organizar tus sesiones.')}</p>
            {needsReview && <p>{pt ? 'Pela sua experiência ou disponibilidade, é recomendável revisar os critérios antes de começar.' : 'Por tu experiencia o disponibilidad, conviene una revisión de elegibilidad antes de iniciar.'}</p>}
            {mismatch && <p>{pt ? 'Esta opção supera o investimento que você indicou. Não recomendamos escolher automaticamente uma modalidade menos adequada.' : 'Esta opción supera la inversión que indicaste. No te recomendamos elegir automáticamente una modalidad menos adecuada.'}</p>}
            <p className="selector-caveat">{pt ? 'É uma orientação comercial, não uma prescrição nem avaliação física. A contratação ainda não está habilitada.' : 'Es una orientación comercial, no una prescripción ni evaluación física. La compra sigue deshabilitada.'}</p>
            <div className="selector-result-actions"><Link className="button button-outline" href={`${pt ? '/pt-br' : ''}/programas/${product.slug}`} data-commerce-event="cta_click" data-analytics-cta="padel_recommendation">{pt ? 'VER FORMATO' : 'Ver formato'}</Link><a className="button button-whatsapp" href={programWhatsAppLink(product.name, priceLabel(product, locale), 'Padel', locale)} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-product={product.slug}>{pt ? 'CONSULTAR PELO WHATSAPP' : 'Consultar por WhatsApp'}</a><button type="button" className="selector-restart" onClick={() => setAnswers([])}>{pt ? 'Recomeçar' : 'Empezar de nuevo'}</button></div>
          </div>
        )}
      </div>
    </section>
  );
}
