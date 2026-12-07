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

const academyCourses = [
  { title: 'Nutrición deportiva', topic: 'NUTRICIÓN', description: 'Conceptos generales para entender su relación con la práctica y el rendimiento.', image: 'academy-course-nutrition' },
  { title: 'Suplementación: evidencia y seguridad', topic: 'SUPLEMENTACIÓN', description: 'Cómo leer la información disponible y reconocer los límites de una guía educativa.', image: 'academy-course-supplements' },
  { title: 'Preparación y recuperación', topic: 'DÍA DE ENTRENAMIENTO', description: 'Principios generales para organizar el antes y el después de entrenar o competir.', image: 'academy-course-matchday' },
];

export function generateStaticParams() { return Object.keys(categories).map((category) => ({ category })); }

export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) notFound();
  if (category === 'padel') return <PadelLanding />;

  const [title, description] = categories[category as keyof typeof categories];
  if (category === 'academy') return (
    <main className="site-shell academy-page">
      <section className="academy-hero">
        <div className="academy-hero-copy">
          <p className="eyebrow">GUARANÍ ACADEMY</p>
          <h1>Aprender también<br /><em>es entrenar.</em></h1>
          <p>Un espacio de cursos y guías para acercarte al entrenamiento, la nutrición y la suplementación con criterio.</p>
          <span className="coming-soon">CAMPUS EN PREPARACIÓN</span>
          <Link className="button button-outline" href="/">Volver al inicio</Link>
        </div>
        <div className="academy-hero-image" role="img" aria-label="Deportista enfocada durante una sesión de entrenamiento" />
      </section>
      <section className="academy-library" aria-labelledby="academy-library-title">
        <div className="academy-library-heading"><p className="eyebrow">CONTENIDO ACADÉMICO</p><h2 id="academy-library-title">Rutas de<br /><em>aprendizaje.</em></h2><p>Estos temas forman parte de la propuesta académica en desarrollo. El contenido todavía no está disponible.</p></div>
        <div className="academy-course-grid">
          {academyCourses.map((course) => (
            <article className={`academy-course ${course.image}`} key={course.title}>
              <div className="academy-course-image" role="img" aria-label={`Imagen de ${course.topic.toLowerCase()}`} />
              <div className="academy-course-copy"><p className="eyebrow">{course.topic}</p><h3>{course.title}</h3><p>{course.description}</p><span>PRÓXIMAMENTE</span></div>
            </article>
          ))}
        </div>
        <p className="academy-footnote">Contenido educativo general. No reemplaza la orientación individual de profesionales habilitados.</p>
      </section>
    </main>
  );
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
