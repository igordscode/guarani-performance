import { notFound } from 'next/navigation';
import Link from 'next/link';
import PadelLanding from '../../components/PadelLanding';
import { products, priceLabel } from '../../lib/catalog';

const categories = {
  padel: ['Padel', 'Preparación física para la cancha.'],
  gym: ['Gym', 'Fuerza, técnica y progresión.'],
  combat: ['Combat', 'Preparación física para deportes de combate.'],
  academy: ['Academy', 'Fundamentos del rendimiento.'],
} as const;

export function generateStaticParams() { return Object.keys(categories).map((category) => ({ category })); }

export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) notFound();
  if (category === 'padel') return <PadelLanding />;

  const [title, description] = categories[category as keyof typeof categories];
  if (category === 'academy') return <main className="site-shell academy-page"><section><p className="eyebrow">GUARANÍ ACADEMY</p><h1>Aprender también<br/><em>es entrenar.</em></h1><p>Una sección dedicada a fundamentos, criterio y educación para el rendimiento.</p><span className="coming-soon">PRÓXIMAMENTE</span><Link className="button button-outline" href="/">Volver al inicio</Link></section></main>;
  return (
    <main className="site-shell category-page">
      <section className={`category-hero category-hero-${category}`}>
        <p className="eyebrow"><span className="eyebrow-mark" /> GUARANÍ / {title.toUpperCase()}</p>
        <h1>{title === 'Gym' ? <>Entrená con método.<br /><em>Progresá con intención.</em></> : <>Aprendé para<br /><em>rendir mejor.</em></>}</h1>
        <p>{description} Esta vertical forma parte de un sistema de entrenamiento y educación en desarrollo.</p>
        <Link className="button button-gold" href="#programas">Explorá esta vertical <span aria-hidden="true">↓</span></Link>
      </section>
      <section className="category-intro section-frame">
        <div className="section-kicker"><span>01</span><span>GUARANÍ PERFORMANCE LAB</span></div>
        <div className="intro-grid"><h2>Una dirección<br /><em>para cada objetivo.</em></h2><p>Entrenamiento. Ciencia. Rendimiento. Los programas se están desarrollando con alcances y condiciones propios para cada vertical; la disponibilidad se comunica de forma transparente.</p></div>
      </section>
      <section className="category-catalog section-frame" id="programas"><div className="section-kicker"><span>02</span><span>PROGRAMAS</span></div><div className="catalog-list">{products.filter((product) => product.category === category).map((product, index) => <Link className="catalog-row" href={`/programas/${product.slug}`} key={product.slug}><span>0{index + 1} / {title.toUpperCase()}</span><strong>{product.name}</strong><span>{product.description}</span><b>{priceLabel(product)} <i aria-hidden="true">↗</i></b></Link>)}</div><p className="status-note">Los programas de esta vertical todavía no están habilitados para compra.</p></section>
    </main>
  );
}
