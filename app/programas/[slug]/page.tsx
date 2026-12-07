import {notFound} from 'next/navigation';
import Link from 'next/link';
import {products,priceLabel} from '../../../lib/catalog';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function Program({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(p=>p.slug===slug);if(!p)notFound();return <main><section className="hero"><p className="eyebrow">{p.category.toUpperCase()} / PROGRAMA</p><h1>{p.name}</h1><p>{p.description}</p><p>{priceLabel(p)}</p></section><section className="section"><h2>En preparación</h2><p>El programa todavía no está disponible para compra. Su publicación está sujeta a revisión.</p><Link className="cta" href={'/'+p.category}>Ver otros programas</Link></section></main>}