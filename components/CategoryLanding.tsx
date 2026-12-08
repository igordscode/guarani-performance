import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import PadelLanding from './PadelLanding';
import { products, priceLabel } from '../lib/catalog';
import { verticalInterestLink } from '../lib/whatsapp';
import { damAssets } from '../lib/dam-assets';

type Category = 'padel' | 'gym' | 'combat' | 'academy';
type Locale = 'es-PY' | 'pt-BR';

const academyCourses = [
  { title: 'Nutrición deportiva', titlePt: 'Nutrição esportiva', topic: 'NUTRICIÓN', topicPt: 'NUTRIÇÃO', description: 'Conceptos generales para entender su relación con la práctica y el rendimiento.', descriptionPt: 'Conceitos gerais para entender a relação com a prática esportiva e o desempenho.', image: 'academy-course-nutrition', asset: damAssets.academy.nutrition },
  { title: 'Suplementación: evidencia y seguridad', titlePt: 'Suplementação: evidência e segurança', topic: 'SUPLEMENTACIÓN', topicPt: 'SUPLEMENTAÇÃO', description: 'Cómo leer la información disponible y reconocer los límites de una guía educativa.', descriptionPt: 'Como ler as informações disponíveis e reconhecer os limites de um guia educativo.', image: 'academy-course-supplements', asset: damAssets.academy.supplements },
  { title: 'Preparación y recuperación', titlePt: 'Preparação e recuperação', topic: 'DÍA DE ENTRENAMIENTO', topicPt: 'DIA DE TREINO', description: 'Principios generales para organizar el antes y el después de entrenar o competir.', descriptionPt: 'Princípios gerais para organizar o antes e o depois do treino ou da competição.', image: 'academy-course-matchday', asset: damAssets.academy.recovery },
];

export default function CategoryLanding({ category, locale = 'es-PY' }: { category: Category; locale?: Locale }) {
  const pt = locale === 'pt-BR';
  if (category === 'padel') return <PadelLanding locale={locale} />;
  if (!['gym', 'combat', 'academy'].includes(category)) notFound();
  const names: Record<Exclude<Category,'padel'>, [string,string]> = {
    gym: ['Gym','Academia'], combat: ['Combat','Combate'], academy: ['Academy','Academia'],
  };
  const title = names[category][pt ? 1 : 0];
  if (category === 'academy') return <main className="site-shell academy-page">
    <section className="academy-hero">
      <div className="academy-hero-copy">
        <p className="eyebrow">GUARANÍ ACADEMY</p>
        <h1>{pt ? <>APRENDER<br /><em>TAMBÉM É TREINAR.</em></> : <>Aprender también<br /><em>es entrenar.</em></>}</h1>
        <p>{pt ? 'Cursos e guias para entender treinamento, nutrição e suplementação com critério.' : 'Un espacio de cursos y guías para acercarte al entrenamiento, la nutrición y la suplementación con criterio.'}</p>
        <span className="coming-soon">{pt ? 'CAMPUS EM PREPARAÇÃO' : 'CAMPUS EN PREPARACIÓN'}</span>
        <div className="academy-hero-actions">
          <a className="button button-gold" href={verticalInterestLink('Academy', undefined, locale)} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category="academy">{pt ? 'QUERO RECEBER NOVIDADES' : 'Quiero recibir novedades'}</a>
          <Link className="button button-outline" href={pt ? '/pt-br' : '/'}>{pt ? 'INÍCIO' : 'Volver al inicio'}</Link>
        </div>
      </div>
      <div className={`academy-hero-image${pt ? '' : ' academy-hero-image-study'}`} role="img" aria-label={pt ? 'Atleta fazendo mobilidade, em uma cena ilustrativa' : 'Atleta estudiando anatomía deportiva y tomando notas; escena editorial ilustrativa'} data-asset-id={pt ? damAssets.academy.heroMobility.id : damAssets.academy.hero.id} style={{ '--academy-hero-image': `url('${pt ? damAssets.academy.heroMobility.src : damAssets.academy.hero.src}')` } as CSSProperties} />
    </section>
    <section className="academy-library" aria-labelledby="academy-library-title">
      <div className="academy-library-heading"><p className="eyebrow">{pt ? 'CONTEÚDO ACADÊMICO' : 'CONTENIDO ACADÉMICO'}</p><h2 id="academy-library-title">{pt ? <>TRILHAS DE<br /><em>APRENDIZADO.</em></> : <>Rutas de<br /><em>aprendizaje.</em></>}</h2><p>{pt ? 'Estes temas fazem parte da proposta acadêmica em desenvolvimento. O conteúdo ainda não está disponível.' : 'Estos temas forman parte de la propuesta académica en desarrollo. El contenido todavía no está disponible.'}</p></div>
      <div className="academy-course-grid">
        {academyCourses.map((course) => <article className={`academy-course ${course.image}`} key={course.title}>
          <div className="academy-course-image" role="img" aria-label={pt ? `Imagem ilustrativa sobre ${course.topicPt.toLowerCase()}` : `Imagen ilustrativa sobre ${course.topic.toLowerCase()}`} data-asset-id={course.asset.id} style={{ '--course-image': `url('${course.asset.src}')` } as CSSProperties} />
          <div className="academy-course-copy"><p className="eyebrow">{pt ? course.topicPt : course.topic}</p><h3>{pt ? course.titlePt : course.title}</h3><p>{pt ? course.descriptionPt : course.description}</p><span>{pt ? 'EM BREVE' : 'PRÓXIMAMENTE'}</span><a className="academy-course-interest" href={verticalInterestLink('Academy', pt ? course.titlePt : course.title, locale)} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category="academy">{pt ? 'QUERO SABER QUANDO ESTIVER DISPONÍVEL' : 'Avisarme cuando esté disponible'}</a></div>
        </article>)}
      </div>
      <aside className="academy-disclaimer">
        <p className="eyebrow">{pt ? 'INFORMAÇÕES IMPORTANTES' : 'INFORMACIÓN IMPORTANTE'}</p>
        <p>{pt ? 'Conteúdo educativo geral. Não substitui a orientação individual de profissionais habilitados. Ao abrir o WhatsApp, a mensagem fica pronta para você revisar e enviar. O site não salva seus dados nem inscreve você numa lista.' : 'Contenido educativo general. No reemplaza la orientación individual de profesionales habilitados. Al abrir WhatsApp, tu mensaje queda listo para que lo revises y envíes. El sitio no guarda tus datos ni te agrega a una lista.'}</p>
      </aside>
    </section>
  </main>;

  const description = category === 'gym'
    ? (pt ? 'Força, técnica e progressão.' : 'Fuerza, técnica y progresión.')
    : (pt ? 'Preparação física para esportes de combate.' : 'Preparación física para deportes de combate.');
  const interest = verticalInterestLink(title, undefined, locale);
  return <main className="site-shell category-page">
    <section className={`category-hero category-hero-${category}`} data-asset-id={category === 'gym' ? damAssets.gym.hero.id : damAssets.combat.hero.id} style={{ '--category-image': `url('${category === 'gym' ? damAssets.gym.hero.src : damAssets.combat.hero.src}')` } as CSSProperties}>
      <p className="eyebrow">GUARANÍ / {title.toUpperCase()}</p>
      <h1>{category === 'gym' ? (pt ? <>TREINE COM MÉTODO.<br /><em>EVOLUA COM INTENÇÃO.</em></> : <>Entrená con método.<br /><em>Progresá con intención.</em></>) : (pt ? <>PREPARAÇÃO FÍSICA.<br /><em>PARA O COMBATE.</em></> : <>Preparación física.<br /><em>Para deportes de combate.</em></>)}</h1>
      <p>{description} {pt ? 'Esta modalidade faz parte de um sistema de treinamento e educação em desenvolvimento.' : 'Esta vertical forma parte de un sistema de entrenamiento y educación en desarrollo.'}</p>
      <div className="category-hero-actions">
        <a className="button button-gold" href={interest} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category={category}>{pt ? 'DEIXAR MEU INTERESSE' : 'Quiero recibir novedades'}</a>
        {category === 'gym' && <Link className="button button-outline" href="#programas">{pt ? 'VER PROGRAMAS' : 'Explorá esta vertical'}</Link>}
      </div>
    </section>
    {category === 'combat' ? <section className="combat-development section-frame">
      <div className="section-kicker"><span>01</span><span>{pt ? 'GUARANÍ COMBATE / EM DESENVOLVIMENTO' : 'GUARANÍ COMBAT / EN DESARROLLO'}</span></div>
      <div className="combat-development-grid"><h2>{pt ? <>UMA NOVA<br /><em>PROPOSTA ESTÁ<br />EM PREPARAÇÃO.</em></> : <>UNA NUEVA<br /><em>PROPUESTA ESTÁ<br />EN PREPARACIÓN.</em></>}</h2><div><p>{pt ? 'Estamos organizando esta modalidade e definindo seu escopo. Ainda não há programas de combate disponíveis para contratação.' : 'Estamos organizando esta vertical y definiendo su alcance. Todavía no hay programas de combate disponibles para contratar.'}</p><a className="button button-gold" href={interest} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category="combat">{pt ? 'REGISTRAR MEU INTERESSE' : 'Dejar mi interés'}</a><span>{pt ? 'Mensagem preparada no WhatsApp. Você revisa e envia.' : 'Mensaje preparado en WhatsApp. Lo revisas y lo envías.'}</span></div></div>
      <figure className="combat-preparation-image"><Image data-asset-id={damAssets.combat.preparation.id} src={damAssets.combat.preparation.src} alt={pt ? 'Atleta ajustando as bandagens antes do treino; imagem editorial, não é um tutorial' : 'Atleta ajustando las vendas antes de entrenar; imagen editorial, no es un tutorial'} fill sizes="(max-width: 720px) 100vw, 74vw" /><figcaption>{pt ? 'PREPARAÇÃO / IMAGEM ILUSTRATIVA' : 'PREPARACIÓN / IMAGEN ILUSTRATIVA'}</figcaption></figure>
    </section> : <>
      <section className="category-intro section-frame">
        <div className="section-kicker"><span>01</span><span>GUARANÍ PERFORMANCE LAB</span></div>
        <div className="intro-grid"><h2>{pt ? <>UMA DIREÇÃO<br /><em>PARA CADA OBJETIVO.</em></> : <>Una dirección<br /><em>para cada objetivo.</em></>}</h2><p>{pt ? 'Treinamento. Ciência. Desempenho. Os programas estão sendo desenvolvidos com escopo e condições próprios para cada modalidade; a disponibilidade será comunicada com transparência.' : 'Entrenamiento. Ciencia. Rendimiento. Los programas se están desarrollando con alcances y condiciones propios para cada vertical; la disponibilidad se comunica de forma transparente.'}</p></div>
      </section>
      {category === 'gym' && <section className="gym-image-story section-frame">
        <div className="section-kicker"><span>02</span><span>{pt ? 'FORÇA / IMAGEM EDITORIAL' : 'FUERZA / IMAGEN EDITORIAL'}</span></div>
        <div className="gym-image-story-heading"><h2>{pt ? <>TREINO COM<br /><em>UMA DIREÇÃO.</em></> : <>Entrenamiento<br /><em>con dirección.</em></>}</h2><p>{pt ? 'Cenas ilustrativas para apresentar a vertical. Não representam uma academia própria nem demonstram técnicas ou cargas recomendadas.' : 'Escenas ilustrativas para presentar esta vertical. No representan un gimnasio propio ni demuestran técnicas o cargas recomendadas.'}</p></div>
        <div className="gym-image-grid">
          <figure><Image data-asset-id={damAssets.gym.strength.id} src={damAssets.gym.strength.src} alt={pt ? 'Disco sendo colocado em uma barra, cena ilustrativa' : 'Disco colocado en una barra, escena ilustrativa'} fill sizes="(max-width: 720px) 100vw, 66vw" /><figcaption>{pt ? 'FORÇA / CENA ILUSTRATIVA' : 'FUERZA / ESCENA ILUSTRATIVA'}</figcaption></figure>
          <figure><Image data-asset-id={damAssets.gym.upperLower.id} src={damAssets.gym.upperLower.src} alt={pt ? 'Atleta treinando com halter, imagem editorial sem instrução técnica' : 'Atleta entrenando con mancuerna, imagen editorial sin instrucción técnica'} fill sizes="(max-width: 720px) 100vw, 34vw" /><figcaption>GYM / UPPER LOWER</figcaption></figure>
        </div>
      </section>}
      <section className="category-catalog section-frame" id="programas"><div className="section-kicker"><span>{category === 'gym' ? '03' : '02'}</span><span>{pt ? 'PROGRAMAS' : 'PROGRAMAS'}</span></div><div className="catalog-list">{products.filter((product) => product.category === category).map((product, index) => <Link className="catalog-row" href={`${pt ? '/pt-br' : ''}/programas/${product.slug}`} key={product.slug}><span>0{index + 1} / {title.toUpperCase()}</span><strong>{product.name}</strong><span>{pt ? ({'full-body':'Quatro semanas, três sessões por semana.','upper-lower':'Quatro semanas, quatro sessões por semana.'}[product.slug] ?? product.description) : product.description}</span><b>{priceLabel(product, locale)}</b></Link>)}</div><p className="status-note">{pt ? 'Os programas desta modalidade ainda não estão disponíveis para contratação. Se você enviar uma mensagem pelo WhatsApp, nossa equipe responderá manualmente. O site não salva seus dados nem cria uma inscrição.' : 'Los programas de esta vertical todavía no están habilitados para compra. Si dejás un mensaje por WhatsApp, abriremos tu consulta manualmente; el sitio no guarda datos ni crea una suscripción.'}</p></section>
    </>}
  </main>;
}
