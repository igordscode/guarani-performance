import Link from 'next/link';

const verticals = [
  { number: '01', title: 'Padel', note: 'Preparación para lo que pasa entre partidos.', href: '/padel', className: 'vertical-padel', status: 'DISPONIBLE PARA CONOCER' },
  { number: '02', title: 'Gym', note: 'Fuerza y progresión con una dirección clara.', href: '/gym', className: 'vertical-gym', status: 'EXPLORAR' },
  { number: '03', title: 'Academy', note: 'Conocimiento para entrenar con criterio.', href: '/academy', className: 'vertical-academy', status: 'EXPLORAR' },
];

export default function Home() {
  return (
    <main className="site-shell home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> THE ART OF PERFORMANCE</p>
          <h1>Tu potencial.<br /><em>En evolución.</em></h1>
          <p className="home-lede">Entrenamiento con propósito, ciencia y rendimiento para acompañar lo que querés hacer.</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/padel">Descubrí Guaraní Padel <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href="#verticales">Conocé las verticales <span aria-hidden="true">↓</span></a>
          </div>
          <div className="home-signature"><span>ENTRENAMIENTO</span><i /> <span>CIENCIA</span><i /> <span>RENDIMIENTO</span></div>
        </div>
        <div className="home-hero-image" role="img" aria-label="Jugador de pádel concentrado antes de entrar en la cancha">
          <div className="image-caption"><span>01 — PREPARACIÓN</span><span>FUERA DE LA CANCHA</span></div>
        </div>
        <div className="home-index" aria-hidden="true">GPL / 001</div>
      </section>

      <section className="brand-statement" id="verticales">
        <p className="eyebrow">UNA MARCA. DIFERENTES CAMINOS.</p>
        <div className="statement-row"><h2>Entrená con<br /><em>una dirección.</em></h2><p>Una misma mirada sobre el rendimiento. Programas y contenidos organizados por deporte, objetivo y nivel de acompañamiento.</p></div>
      </section>

      <section className="vertical-grid" aria-label="Verticales de Guaraní Performance Lab">
        {verticals.map((vertical) => (
          <Link className={`vertical-card ${vertical.className}`} href={vertical.href} key={vertical.number}>
            <span className="vertical-number">{vertical.number} / GPL</span>
            <span className="vertical-orbit" aria-hidden="true"><span /></span>
            <span className="vertical-status">{vertical.status}</span>
            <h3>{vertical.title}</h3>
            <p>{vertical.note}</p>
            <span className="vertical-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </section>

      <section className="expansion-band">
        <span className="eyebrow">EN DESARROLLO</span>
        <p>Football <i /> Combat</p>
        <span>Las próximas verticales de Guaraní.</span>
      </section>

      <section className="home-method">
        <div><p className="eyebrow">EL SISTEMA</p><h2>Menos improvisación.<br /><em>Más intención.</em></h2></div>
        <div className="method-steps"><p><span>01</span> Elegí un camino que se acerque a tu objetivo.</p><p><span>02</span> Seguí una estructura clara y registrá tu proceso.</p><p><span>03</span> Ajustá el recorrido según tu contexto y el acompañamiento elegido.</p></div>
      </section>
      <section className="closing-cta"><p className="eyebrow">GUARANÍ PADEL</p><h2>El partido empieza<br /><em>entre partidos.</em></h2><Link className="button button-light" href="/padel">Conocé la propuesta <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
