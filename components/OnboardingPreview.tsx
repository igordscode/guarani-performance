'use client';
import {useState} from 'react';
import Link from 'next/link';
import {journeys,onboardingProduct,type OnboardingSlug} from '../lib/onboarding';
const roles={athlete:'Atleta',coach:'Entrenador',system:'Guarani'};
const stepsPt:Record<OnboardingSlug,{title:string;description:string;items:string[];owner:'athlete'|'coach'|'system'}[]>={
 'padel-program':[
  {title:'Seu ponto de partida',description:'Conheça a estrutura da experiência antes de treinar.',items:['Confirmação de acesso após pagamento validado','Orientações de segurança e escopo do serviço','Revisão dos requisitos do programa'],owner:'system'},
  {title:'Prepare seu espaço',description:'Confira os requisitos antes de começar o programa autônomo.',items:['Experiência básica de treinamento','Acesso aos equipamentos necessários','Três dias disponíveis por semana','Em caso de dor, lesão ou restrições, consulte um profissional antes de começar'],owner:'athlete'},
  {title:'Organize suas quatro semanas',description:'A estrutura prevista inclui doze sessões; a adaptação depende da sua situação.',items:['Calendário de sessões','Biblioteca de exercícios','Registro de progresso','Guia de preparação e recuperação'],owner:'athlete'},
  {title:'Treine e registre',description:'Siga as instruções revisadas e registre sua experiência.',items:['Observe a técnica e sua tolerância','Registre as sessões realizadas ou adaptadas','Não force a progressão se sentir dor ou mal-estar'],owner:'athlete'},
 ],
 'padel-personalized':[
  {title:'Seu ponto de partida',description:'Conheça a estrutura da experiência antes de treinar.',items:['Confirmação de acesso após pagamento validado','Orientações de segurança e escopo do serviço','Revisão dos requisitos do programa'],owner:'system'},
  {title:'Conhecendo seu contexto',description:'A avaliação inicial será feita em um espaço privado e autorizado.',items:['Objetivo e experiência de treinamento','Frequência de pádel e disponibilidade semanal','Equipamentos e calendário esportivo','Consentimento e triagem profissional antes de começar'],owner:'athlete'},
  {title:'Revisão profissional',description:'O treinador revisará as informações antes de entregar um plano individual.',items:['Revisar requisitos e limitações','Definir adaptações e planejamento','Confirmar que o atleta compreendeu as orientações'],owner:'coach'},
  {title:'Seu plano individual',description:'Acesso ao plano somente após a revisão correspondente.',items:['Calendário combinado','Instruções e registro das sessões','Orientações de recuperação'],owner:'coach'},
  {title:'Encerramento do ciclo',description:'Avalie a experiência e os próximos passos com o treinador.',items:['Revisão das sessões e feedback','Check-in final','Decisão sobre a continuidade'],owner:'coach'},
 ],
 'padel-coaching':[
  {title:'Seu ponto de partida',description:'Conheça a estrutura da experiência antes de treinar.',items:['Confirmação de acesso após pagamento validado','Orientações de segurança e escopo do serviço','Revisão dos requisitos do programa'],owner:'system'},
  {title:'Conhecendo seu contexto',description:'A avaliação inicial será feita em um espaço privado e autorizado.',items:['Objetivo e experiência de treinamento','Frequência de pádel e disponibilidade semanal','Equipamentos e calendário esportivo','Consentimento e triagem profissional antes de começar'],owner:'athlete'},
  {title:'Revisão profissional',description:'O treinador revisará as informações antes de entregar um plano individual.',items:['Revisar requisitos e limitações','Definir adaptações e planejamento','Confirmar que o atleta compreendeu as orientações'],owner:'coach'},
  {title:'Seu plano individual',description:'Acesso ao plano somente após a revisão correspondente.',items:['Calendário combinado','Instruções e registro das sessões','Orientações de recuperação'],owner:'coach'},
  {title:'Acompanhamento semanal',description:'Compartilhe sua evolução com o treinador pelo canal privado combinado.',items:['Sessões realizadas e dificuldades','Revisão da recuperação e do calendário','Ajustes aprovados pelo treinador'],owner:'coach'},
  {title:'Revisão e continuidade',description:'Avalie o ciclo e decida sobre a renovação.',items:['Revisar objetivos e evolução','Ajustar próximos passos','Confirmar continuidade sem renovação automática'],owner:'coach'},
 ]
};
export default function OnboardingPreview({slug,locale='es-PY'}:{slug:OnboardingSlug;locale?:'es-PY'|'pt-BR'}){
 const pt=locale==='pt-BR';const steps=pt?stepsPt[slug]:journeys[slug];const product=onboardingProduct(slug);
 const ptRoles={athlete:'Atleta',coach:'Treinador',system:'Guaraní'};
 const [index,setIndex]=useState(0);const step=steps[index];const finished=index===steps.length;
 return <main className="section onboarding-preview">
 <p className="eyebrow">GUARANÍ / {pt?'PRÉVIA DA EXPERIÊNCIA':'EXPERIENCIA DEL ATLETA'}</p><h1>{product.name}</h1>
 <p>{pt?'Prévia do percurso. Não é uma conta ativa, avaliação nem confirmação de contratação. Nenhum dado é solicitado ou armazenado.':'Vista previa del recorrido. No es una cuenta activa, una evaluación ni una confirmación de compra. No se solicitan ni guardan datos.'}</p>
 <div className="onboarding-shell"><nav aria-label={pt?'Etapas do percurso':'Etapas del recorrido'} className="onboarding-steps">{steps.map((s,i)=><button key={s.title} type="button" aria-current={i===index?'step':undefined} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,'0')}</span>{s.title}</button>)}</nav>
 <section className="onboarding-card" aria-live="polite">
 <progress value={index} max={steps.length} aria-label="Recorrido explorado"/>
 {finished?<><p className="eyebrow">{pt?'PERCURSO EXPLORADO':'RECORRIDO EXPLORADO'}</p><h2>{pt?'Agora você conhece o próximo passo.':'Ya conocés tu próximo paso.'}</h2><p>{pt?'A ativação real depende da disponibilidade, do acesso autorizado e das revisões correspondentes.':'La activación real dependerá de la disponibilidad, el acceso autorizado y las revisiones correspondientes.'}</p><button type="button" onClick={()=>setIndex(0)}>{pt?'Voltar ao início':'Volver al inicio'}</button></>:<><p className="eyebrow">{pt?'ETAPA':'ETAPA'} {index+1} / {steps.length} · {pt?ptRoles[step.owner]:roles[step.owner]}</p><h2>{step.title}</h2><p>{step.description}</p><ul className="feature-list">{step.items.map(item=><li key={item}>{item}</li>)}</ul><div className="onboarding-actions"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>{pt?'Anterior':'Anterior'}</button><button className="cta" type="button" onClick={()=>setIndex(i=>i+1)}>{index===steps.length-1?(pt?'Finalizar prévia':'Finalizar vista previa'):(pt?'Próxima etapa':'Siguiente')}</button></div></>}
 </section></div>{slug==='padel-program'&&<p><Link className="cta" href={`${pt?'/pt-br':''}/entrenamiento/preview`}>{pt?'Explorar calendário de treinamento':'Explorar calendario de entrenamiento'}</Link></p>}<Link href={`${pt?'/pt-br':''}/programas/${slug}`}>{pt?'Voltar ao programa':'Volver al programa'}</Link></main>
}
