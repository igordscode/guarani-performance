'use client';
import {useState,useEffect} from 'react';
import {trackCommerce} from './CommerceTelemetry';
import Link from 'next/link';
import {products,priceLabel} from '../lib/catalog';
const questions=[
{title:'¿Qué querés mejorar?',options:['Preparación física para pádel','Fuerza y estabilidad','Organización del entrenamiento']},
{title:'¿Cuál es tu experiencia?',options:['Estoy empezando','Tengo experiencia básica','Entreno regularmente']},
{title:'¿Cuántos días podés entrenar por semana?',options:['1–2 días','3 días','4 o más días']},
{title:'¿Cómo preferís entrenar?',options:['Por mi cuenta','Con un plan individual','Con seguimiento semanal']},
{title:'¿Necesitás adaptar el plan a tu rutina?',options:['No necesariamente','Sí, a mis horarios y recursos']},
{title:'¿Qué inversión te resulta cómoda?',options:['Hasta Gs. 97.000','Hasta Gs. 197.000','Gs. 350.000 mensuales','Prefiero evaluar opciones']}
];
export default function ProgramSelector(){
const [answers,setAnswers]=useState<number[]>([]);const step=answers.length;
const done=step===questions.length;
const needsReview=answers[1]===0||answers[2]===0;
const tier=answers[3]===2?2:answers[3]===1||answers[4]===1||needsReview?1:0;
const budget=answers[5]===3?2:answers[5];
const product=products[tier];
const mismatch=done&&tier>budget;
useEffect(()=>{if(done)trackCommerce('recommendation_complete',{product:product.slug});},[done,product.slug]);
return <section id="selector" className="section comparison" style={{scrollMarginTop:100}}><p className="eyebrow">PADEL / TU CAMINO</p><h2>Encontrá tu programa.</h2><p>Orientación comercial para pádel recreativo adulto. No es una evaluación física ni clínica.</p><div className="tile" style={{maxWidth:760,margin:'24px auto',padding:'clamp(20px,4vw,40px)'}}>{!done?<><p aria-live="polite">Pregunta {step+1} de {questions.length}</p><progress value={step} max={questions.length} style={{width:'100%',accentColor:'#A27E39'}}/><h3>{questions[step].title}</h3><div style={{display:'grid',gap:12}}>{questions[step].options.map((option,i)=><button type="button" className="tile" style={{cursor:'pointer',textAlign:'left',font:'inherit',color:'inherit'}} key={option} onClick={()=>setAnswers(a=>[...a,i])}>{option}</button>)}</div>{step>0&&<button type="button" onClick={()=>setAnswers(a=>a.slice(0,-1))} style={{marginTop:16}}>Volver</button>}</>:<div aria-live="polite"><p className="eyebrow">{mismatch?'OPCIÓN A EVALUAR':'TU OPCIÓN SUGERIDA'}</p><h3>{product.name}</h3><strong>{priceLabel(product)}</strong><p>{tier===2?'Preferís seguimiento semanal y ajustes.':tier===1?'Tu perfil indica que conviene evaluar una planificación individual.':'Buscás autonomía y disponés de tiempo para un programa estructurado.'}</p>{needsReview&&<p>Por tu experiencia o disponibilidad, necesitás una revisión previa antes de comenzar. El programa autónomo no es la primera opción.</p>}{mismatch&&<p>Esta opción supera tu presupuesto indicado. No recomendamos sustituirla automáticamente por un plan menos adecuado.</p>}<p>Tu objetivo orientará la planificación, no determina una prescripción. Programas en preparación; compra aún no habilitada.</p><Link className="cta" data-commerce-event="offer_select" data-product={product.slug} href={'/programas/'+product.slug}>Conocer el programa</Link><p><a href="#programas">Comparar todas las opciones</a></p><button type="button" onClick={()=>setAnswers([])}>Empezar de nuevo</button></div>}</div></section>
}