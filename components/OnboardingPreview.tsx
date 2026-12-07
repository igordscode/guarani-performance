'use client';
import {useState} from 'react';
import Link from 'next/link';
import {journeys,onboardingProduct,type OnboardingSlug} from '../lib/onboarding';
const roles={athlete:'Atleta',coach:'Entrenador',system:'Guarani'};
export default function OnboardingPreview({slug}:{slug:OnboardingSlug}){
 const steps=journeys[slug];const product=onboardingProduct(slug);
 const [index,setIndex]=useState(0);const step=steps[index];const finished=index===steps.length;
 return <main className="section onboarding-preview">
 <p className="eyebrow">GUARANI / EXPERIENCIA DEL ATLETA</p><h1>{product.name}</h1>
 <p>Vista previa del recorrido. No es una cuenta activa, una evaluación ni una confirmación de compra. No se solicitan ni guardan datos.</p>
 <div className="onboarding-shell"><nav aria-label="Etapas del recorrido" className="onboarding-steps">{steps.map((s,i)=><button key={s.title} type="button" aria-current={i===index?'step':undefined} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,'0')}</span>{s.title}</button>)}</nav>
 <section className="onboarding-card" aria-live="polite">
 <progress value={index} max={steps.length} aria-label="Recorrido explorado"/>
 {finished?<><p className="eyebrow">RECORRIDO EXPLORADO</p><h2>Ya conocés tu próximo paso.</h2><p>La activación real dependerá de la disponibilidad, el acceso autorizado y las revisiones correspondientes.</p><button type="button" onClick={()=>setIndex(0)}>Volver al inicio</button></>:<><p className="eyebrow">ETAPA {index+1} / {steps.length} · {roles[step.owner]}</p><h2>{step.title}</h2><p>{step.description}</p><ul className="feature-list">{step.items.map(item=><li key={item}>{item}</li>)}</ul><div className="onboarding-actions"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Anterior</button><button className="cta" type="button" onClick={()=>setIndex(i=>i+1)}>{index===steps.length-1?'Finalizar vista previa':'Siguiente'}</button></div></>}
 </section></div>{slug==='padel-program'&&<p><Link className="cta" href="/entrenamiento/preview">Explorar calendario de entrenamiento</Link></p>}<Link href={'/programas/'+slug}>Volver al programa</Link></main>
}