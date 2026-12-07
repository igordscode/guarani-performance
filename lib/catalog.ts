export const products = [
{slug:'padel-program',category:'padel',name:'Padel Performance Program',description:'Programa estructurado de cuatro semanas.',price:97000,monthly:false},
{slug:'padel-personalized',category:'padel',name:'Padel Personalized',description:'Cuatro semanas con evaluación y planificación individual.',price:197000,monthly:false},
{slug:'padel-coaching',category:'padel',name:'Performance Coaching',description:'Acompañamiento semanal y ajustes del entrenamiento.',price:350000,monthly:true},
{slug:'full-body',category:'gym',name:'Full Body Foundations',description:'Cuatro semanas, tres sesiones por semana.',price:null,monthly:false},
{slug:'upper-lower',category:'gym',name:'Upper Lower Performance',description:'Cuatro semanas, cuatro sesiones por semana.',price:null,monthly:false},
{slug:'nutrition',category:'academy',name:'Nutrition Essentials',description:'Educación sobre alimentación y rendimiento.',price:null,monthly:false},
{slug:'supplements',category:'academy',name:'Supplementation Essentials',description:'Fundamentos, evidencia y seguridad.',price:null,monthly:false},
{slug:'match-day',category:'academy',name:'Match Day Protocol',description:'Preparación y recuperación para el partido.',price:null,monthly:false}
] as const;
export function priceLabel(p:typeof products[number],locale:'es-PY'|'pt-BR'='es-PY'){return p.price===null?(locale==='pt-BR'?'Preço a definir':'Precio por definir'):'Gs. '+p.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(p.monthly?(locale==='pt-BR'?' / mês':' / mes'):'')}
