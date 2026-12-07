import Image from 'next/image';
import Link from 'next/link';
import ProgramSelector from './ProgramSelector';
import { programWhatsAppLink, verticalInterestLink } from '../lib/whatsapp';

const phases = [
  { week: '01', title: 'Adaptación', note: 'Conocé la estructura y prepará el ritmo.' },
  { week: '02', title: 'Fuerza', note: 'Una base para entrenar con intención.' },
  { week: '03', title: 'Potencia y agilidad', note: 'La progresión prevista del ciclo.' },
  { week: '04', title: 'Consolidación', note: 'Cerrá el ciclo y registrá tu experiencia.' },
];

const offers = [
  {
    slug: 'padel-program',
    number: '01',
    name: 'Program',
    price: 'Gs. 97.000',
    period: '/ 4 semanas',
    intro: 'Una estructura para entrenar por tu cuenta.',
    items: ['12 sesiones organizadas', '17 fichas de ejercicios', 'Guía de preparación y recuperación', 'Registro de entrenamiento'],
    note: 'Para adultos elegibles con experiencia básica de entrenamiento.',
    featured: false,
  },
  {
    slug: 'padel-personalized',
    number: '02',
    name: 'Personalized',
    price: 'Gs. 197.000',
    period: '/ 4 semanas',
    intro: 'Un plan adaptado a tu contexto.',
    items: ['Evaluación inicial', 'Adaptación a tu rutina y objetivos', 'Planificación individual', 'Check-in al final del ciclo'],
    note: 'Opción principal propuesta. Su alcance está sujeto a revisión profesional.',
    featured: true,
  },
  {
    slug: 'padel-coaching',
    number: '03',
    name: 'Coaching',
    price: 'Gs. 350.000',
    period: '/ mes',
    intro: 'Acompañamiento para dar continuidad al proceso.',
    items: ['Evaluación inicial', 'Planificación individual', 'Check-in semanal', 'Ajustes durante el mes'],
    note: 'Servicio mensual propuesto, sujeto a disponibilidad y alcance final.',
    featured: false,
  },
];

const faqs = [
  ['¿Para quién está pensado?', 'La propuesta se dirige a personas adultas que juegan pádel recreativo. El plan autónomo requiere experiencia básica de entrenamiento y debe pasar por criterios de elegibilidad antes de su disponibilidad.'],
  ['¿El programa reemplaza a mi profesor o a mis partidos?', 'No. La preparación física busca complementar tu práctica de pádel y el trabajo de tu profesor.'],
  ['¿Qué recibo en Program?', 'La versión prevista incluye doce sesiones, fichas de ejercicios, una guía educativa de preparación y recuperación, y un registro de entrenamiento. El material sigue en revisión profesional.'],
  ['¿Qué cambia entre las tres opciones?', 'Program ofrece una estructura autónoma. Personalized suma evaluación y adaptación individual con un check-in final. Coaching propone acompañamiento mensual, revisión semanal y ajustes.'],
  ['¿Puedo empezar hoy o pagar ahora?', 'Todavía no. La compra está deshabilitada mientras se completan las revisiones profesionales, técnicas y operativas.'],
  ['¿Sirve para tratar una lesión?', 'No es un tratamiento ni una evaluación clínica. Si tenés dolor, lesión o una restricción de salud, consultá a un profesional de salud antes de entrenar.'],
];

export default function PadelLanding() {
  return (
    <main className="site-shell padel-page">
      <section className="padel-hero">
        <div className="padel-hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> GUARANÍ PADEL <span className="eyebrow-divider">·</span> PERFORMANCE TRAINING</p>
          <h1>El partido<br />empieza <em>entre</em><br /><em>partidos.</em></h1>
          <p className="padel-hero-lede">Prepará tu físico entre partidos, con una estructura de cuatro semanas que complementa tu rutina de pádel.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#planes" data-commerce-event="cta_click" data-analytics-cta="padel_plans_hero">Conocé los programas</a>
            <a className="text-link" href="#metodo">Cómo funciona</a>
          </div>
          <p className="hero-small-note">PARA JUGADORES RECREATIVOS ADULTOS <span>·</span> CONTENIDO EN REVISIÓN</p>
        </div>
        <div className="padel-hero-visual">
          <Image src="/images/padel-focus.webp" alt="Jugador de pádel concentrado antes de entrar a la cancha" fill priority sizes="(max-width: 800px) 100vw, 54vw" />
          <div className="visual-scrim" />
          <div className="visual-coordinates"><span>PREPARACIÓN FÍSICA</span><span>FUERA DE LA CANCHA</span></div>
          <div className="visual-stamp" aria-hidden="true"><span>GUARANÍ PADEL</span><span>PARAGUAY</span></div>
        </div>
        <div className="hero-index" aria-hidden="true"></div>
      </section>

      <div className="padel-ribbon" aria-label="Resumen de la propuesta">
        <span><b>04</b> semanas</span><i />
        <span><b>12</b> sesiones Program</span><i />
        <span><b>03</b> niveles de acompañamiento</span>
        <span className="ribbon-aside">PRE-LANZAMIENTO / SIN COBROS</span>
      </div>

      <section className="padel-intro section-frame" id="metodo">
        <div className="section-kicker"><span>01</span><span>EL ESPACIO ENTRE PARTIDOS</span></div>
        <div className="intro-grid">
          <h2>Jugás al pádel.<br /><em>¿Y cómo entrenás<br />entre partidos?</em></h2>
          <div className="intro-copy"><p>La cancha es una parte de tu juego. La preparación física puede ayudarte a ordenar lo que hacés entre una partida y la siguiente, en conexión con tu rutina, tus tiempos y el nivel de apoyo que elegís.</p><p>Guaraní Padel propone un ciclo de entrenamiento estructurado para complementar tu práctica. Sin promesas de resultados: una dirección más clara para tu proceso.</p><a className="inline-arrow" href="#recorrido">Conocé el recorrido</a></div>
        </div>
      </section>

      <section className="principles-band" aria-label="Pilares de preparación">
        <div className="principle-lead"><span className="eyebrow">EL ENFOQUE</span><h2>El cuerpo<br /><em>también juega.</em></h2></div>
        <article><span>01 /</span><h3>Fuerza</h3><p>Una preparación organizada que complementa el trabajo en cancha.</p></article>
        <article><span>02 /</span><h3>Movimiento</h3><p>Desplazamiento y control corporal forman parte de la estructura prevista.</p></article>
        <article><span>03 /</span><h3>Recuperación</h3><p>Preparación y recuperación incluidas como material educativo general.</p></article>
      </section>

      <section className="cycle-section section-frame" id="recorrido">
        <div className="section-kicker"><span>02</span><span>EL CICLO / CUATRO SEMANAS</span></div>
        <div className="cycle-heading"><h2>Un plan. Cuatro etapas.<br /><em>Tu ritmo.</em></h2><p>La secuencia presenta la estructura prevista del ciclo. Las orientaciones completas están sujetas a revisión profesional antes de su entrega.</p></div>
        <div className="cycle-rail">
          {phases.map((phase) => <article className="cycle-step" key={phase.week}><span className="cycle-week">SEMANA {phase.week}</span><h3>{phase.title}</h3><p>{phase.note}</p></article>)}
        </div>
        <div className="cycle-footnote"><span>ESTRUCTURA DE PROGRAMA</span><span>La duración indica el ciclo; no garantiza un resultado físico o deportivo.</span></div>
      </section>

      <section className="deliverables-section">
        <div className="section-frame deliverables-layout">
          <div className="deliverables-intro"><div className="section-kicker"><span>03</span><span>EL MATERIAL PREVISTO</span></div><h2>Una guía para<br /><em>cada paso.</em></h2><p>El paquete combina planificación, referencias de ejercicio y registro del proceso. Los materiales siguen en revisión y todavía no están disponibles para compra.</p></div>
          <div className="deliverable-list">
            <div><span>START</span><strong>Guía del atleta</strong><small>Orientación para entender el ciclo.</small><b>01</b></div>
            <div><span>TRAIN</span><strong>Plan de cuatro semanas</strong><small>Doce sesiones para Program.</small><b>02</b></div>
            <div><span>MOVE</span><strong>Biblioteca de ejercicios</strong><small>Fichas previstas para el programa.</small><b>03</b></div>
            <div><span>RECOVER</span><strong>Preparación y recuperación</strong><small>Información general, no prescripción individual.</small><b>04</b></div>
            <div><span>TRACK</span><strong>Registro de entrenamiento</strong><small>Un espacio para anotar tu experiencia.</small><b>05</b></div>
          </div>
        </div>
      </section>

      <section className="offer-section section-frame" id="planes">
        <div className="section-kicker"><span>04</span><span>TRES FORMAS DE ACOMPAÑARTE</span></div>
        <div className="offer-heading"><h2>Elegí cómo<br /><em>evolucionar.</em></h2><p>Los precios están aprobados para una prueba comercial futura. La compra sigue deshabilitada hasta completar los controles correspondientes.</p></div>
        <div className="offer-grid">
          {offers.map((offer) => (
            <article className={`offer-card${offer.featured ? ' offer-card-featured' : ''}`} key={offer.slug}>
              <div className="offer-top"><span>{offer.number} / GUARANÍ PADEL</span>{offer.featured && <span className="offer-proposed">OPCIÓN PRINCIPAL PROPUESTA</span>}</div>
              <h3>{offer.name}</h3>
              <p className="offer-intro">{offer.intro}</p>
              <p className="offer-price"><strong>{offer.price}</strong><span>{offer.period}</span></p>
              <ul>{offer.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="offer-note">{offer.note}</p>
              <div className="offer-actions">
                <Link className={offer.featured ? 'button button-gold' : 'button button-outline'} href={`/programas/${offer.slug}`} data-commerce-event="offer_select" data-product={offer.slug}>Ver formato</Link>
                <a className="button button-whatsapp" href={programWhatsAppLink(offer.name, `${offer.price} ${offer.period}`)} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-product={offer.slug}>Comprar por WhatsApp</a>
              </div>
            </article>
          ))}
        </div>
        <p className="offer-caption">Gs. = guaraníes paraguayos. El botón abre WhatsApp con el plan elegido para consultar los próximos pasos. Los precios pueden revisarse y todavía no hay cobros activos.</p>
      </section>

      <section className="selector-section">
        <div className="section-frame"><div className="section-kicker"><span>05</span><span>UNA ORIENTACIÓN INICIAL</span></div><div className="selector-intro"><h2>¿Qué nivel de apoyo<br /><em>te queda mejor?</em></h2><p>Respondé unas preguntas para comparar las modalidades. Es una orientación comercial, no una evaluación física ni clínica.</p></div></div>
        <ProgramSelector />
      </section>

      <section className="professional-section section-frame">
        <div className="section-kicker"><span>06</span><span>RESPONSABILIDAD PROFESIONAL</span></div>
        <div className="professional-layout"><div><p className="eyebrow">GUARANÍ PERFORMANCE LAB</p><h2>Preparación con<br /><em>responsabilidad.</em></h2></div><div><p>Igor Da Silva es el responsable del proyecto Guaraní Performance Lab. La formación, habilitación y alcance profesional para la entrega de cada servicio están pendientes de verificación y revisión antes de abrir inscripciones.</p><p>Por eso, este sitio presenta una propuesta en preparación. No ofrece asesoramiento clínico, atención de lesiones ni planes nutricionales individuales.</p></div></div>
      </section>

      <section className="faq-section section-frame" id="preguntas">
        <div className="section-kicker"><span>07</span><span>ANTES DE EMPEZAR</span></div><div className="faq-layout"><h2>Preguntas<br /><em>frecuentes.</em></h2><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div>
      </section>

      <section className="interest-section" id="interes">
        <p className="eyebrow">GUARANÍ PADEL / EN PREPARACIÓN</p><h2>Tu próximo nivel<br /><em>empieza fuera<br />de la cancha.</em></h2>
        <p>Estamos completando la revisión profesional, técnica y operativa. Si querés recibir novedades o consultar cuándo se habilita, escribinos por WhatsApp. El sitio no guarda tus datos ni procesa pagos.</p>
        <a className="button button-light" href={verticalInterestLink('Padel')} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category="padel">Quiero recibir novedades</a>
        <span className="interest-signoff">TU POTENCIAL. EN EVOLUCIÓN.</span>
      </section>
    </main>
  );
}
