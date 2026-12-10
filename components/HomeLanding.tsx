import Link from 'next/link';
import type { CSSProperties } from 'react';
import { damAssets } from '../lib/dam-assets';

export default function HomeLanding({ locale = 'es-PY' }: { locale?: 'es-PY' | 'pt-BR' }) {
  const pt = locale === 'pt-BR';
  const verticals = [
    { title: 'Padel', note: pt ? 'Preparação para o que acontece entre as partidas.' : 'Preparación para lo que pasa entre partidos.', href: `${pt ? '/pt-br' : ''}/padel`, className: 'vertical-padel', status: pt ? 'CONHECER' : 'CONOCER', asset: damAssets.home.padel },
    { title: 'Gym', note: pt ? 'Força e progressão com direção clara.' : 'Fuerza y progresión con una dirección clara.', href: `${pt ? '/pt-br' : ''}/gym`, className: 'vertical-gym', status: pt ? 'EM DESENVOLVIMENTO' : 'EN DESARROLLO', asset: damAssets.home.gym },
    { title: pt ? 'Combate' : 'Combat', note: pt ? 'Preparação física para esportes de combate.' : 'Preparación física para deportes de combate.', href: `${pt ? '/pt-br' : ''}/combat`, className: 'vertical-combat', status: pt ? 'EM DESENVOLVIMENTO' : 'EN DESARROLLO', asset: damAssets.home.combat },
    { title: pt ? 'Academia' : 'Academy', note: pt ? 'Fundamentos para decidir melhor dentro e fora do treino.' : 'Fundamentos para decidir mejor dentro y fuera del entrenamiento.', href: `${pt ? '/pt-br' : ''}/academy`, className: 'vertical-academy', status: pt ? 'EM BREVE' : 'PRÓXIMAMENTE', asset: damAssets.home.academy },
  ];
  return (
    <main className="site-shell home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">THE ART OF PERFORMANCE</p>
          <h1>{pt ? <>Seu potencial.<br /><em>Em evolução.</em></> : <>Tu potencial.<br /><em>En evolución.</em></>}</h1>
          <p className="home-lede">{pt ? 'Treinamento com propósito, ciência e desempenho para acompanhar o que você quer fazer.' : 'Entrenamiento con propósito, ciencia y rendimiento para acompañar lo que querés hacer.'}</p>
          <div className="hero-actions">
            <Link className="button button-gold" href={`${pt ? '/pt-br' : ''}/padel`} data-commerce-event="cta_click" data-analytics-cta="home_padel_hero">{pt ? 'Conheça Guaraní Pádel' : 'Descubrí Guaraní Padel'}</Link>
            <a className="text-link" href="#verticales">{pt ? 'Conheça as modalidades' : 'Conocé las verticales'}</a>
          </div>
          <div className="home-signature"><span>ENTRENAMIENTO</span><span>CIENCIA</span><span>RENDIMIENTO</span></div>
        </div>
        <div className="home-hero-image" role="img" aria-label={pt ? 'Composição editorial da Guaraní com cenas de força, combate, estudo e pádel' : 'Composición editorial de Guaraní con escenas de fuerza, combate, estudio y pádel'} data-asset-id={damAssets.home.hero.id} style={{ '--home-image': `url('${damAssets.home.hero.src}')` } as CSSProperties}>
          <div className="image-caption"><span>GUARANÍ PERFORMANCE LAB</span><span>{pt ? 'TREINAMENTO · CIÊNCIA · DESEMPENHO' : 'ENTRENAMIENTO · CIENCIA · RENDIMIENTO'}</span></div>
        </div>
      </section>

      <section className="brand-statement" id="verticales">
        <p className="eyebrow">{pt ? 'UMA MARCA. DIFERENTES CAMINHOS.' : 'UNA MARCA. DIFERENTES CAMINOS.'}</p>
        <div className="statement-row"><h2>{pt ? <>Treine com<br /><em>uma direção.</em></> : <>Entrená con<br /><em>una dirección.</em></>}</h2><p>{pt ? 'Um mesmo olhar sobre o desempenho. Programas e conteúdos organizados por esporte, objetivo e nível de acompanhamento.' : 'Una misma mirada sobre el rendimiento. Programas y contenidos organizados por deporte, objetivo y nivel de acompañamiento.'}</p></div>
      </section>

      <section className="vertical-grid" aria-label={pt ? 'Modalidades da Guaraní Performance Lab' : 'Verticales de Guaraní Performance Lab'}>
        {verticals.map((vertical) => (
          <Link className={`vertical-card ${vertical.className}`} href={vertical.href} key={vertical.title} data-commerce-event="cta_click" data-analytics-cta={`home_${vertical.title.toLowerCase()}_vertical`}>
            <span className="vertical-photo" aria-hidden="true" data-asset-id={vertical.asset.id} style={{ '--vertical-image': `url('${vertical.asset.src}')` } as CSSProperties} />
            <span className="vertical-status">{vertical.status}</span>
            <h3>{vertical.title}</h3>
            <p>{vertical.note}</p>
          </Link>
        ))}
      </section>

      <section className="expansion-band">
        <span className="eyebrow">{pt ? 'EM DESENVOLVIMENTO' : 'EN DESARROLLO'}</span>
        <p>{pt ? 'Mais modalidades' : 'Más disciplinas'}</p>
        <span>{pt ? 'Novas propostas em preparação.' : 'Nuevas propuestas, en preparación.'}</span>
      </section>

      <section className="home-method">
        <div><p className="eyebrow">{pt ? 'O SISTEMA' : 'EL SISTEMA'}</p><h2>{pt ? <>Menos improviso.<br /><em>Mais intenção.</em></> : <>Menos improvisación.<br /><em>Más intención.</em></>}</h2></div>
        <div className="method-steps"><p><span>01</span> {pt ? 'Escolha um caminho alinhado ao seu objetivo.' : 'Elegí un camino que se acerque a tu objetivo.'}</p><p><span>02</span> {pt ? 'Siga uma estrutura clara e registre seu processo.' : 'Seguí una estructura clara y registrá tu proceso.'}</p><p><span>03</span> {pt ? 'Ajuste o percurso ao seu contexto e ao acompanhamento escolhido.' : 'Ajustá el recorrido según tu contexto y el acompañamiento elegido.'}</p></div>
      </section>
      <section className="closing-cta"><p className="eyebrow">GUARANÍ PADEL</p><h2>{pt ? <>O jogo começa<br /><em>entre as partidas.</em></> : <>El partido empieza<br /><em>entre partidos.</em></>}</h2><Link className="button button-light" href={`${pt ? '/pt-br' : ''}/padel`}>{pt ? 'Conheça a proposta' : 'Conocé la propuesta'}</Link></section>
    </main>
  );
}
