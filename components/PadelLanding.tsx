import Image from 'next/image';
import Link from 'next/link';
import ProgramSelector from './ProgramSelector';
import { programWhatsAppLink, verticalInterestLink } from '../lib/whatsapp';
import { damAssets } from '../lib/dam-assets';
import { commerce } from '../lib/commerce';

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

export default function PadelLanding({ locale = 'es-PY' }: { locale?: 'es-PY' | 'pt-BR' }) {
  const pt = locale === 'pt-BR';
  const text = pt ? {
    eyebrow: 'TREINAMENTO DE PERFORMANCE EM PÁDEL', titleStart: 'O JOGO', titleMiddle: 'COMEÇA', titleEnd: 'ENTRE AS PARTIDAS.',
    lede: 'Prepare seu físico entre as partidas, com uma estrutura de quatro semanas que complementa sua rotina de pádel.', plans: 'CONHEÇA OS PROGRAMAS', method: 'COMO FUNCIONA', audience: 'PARA JOGADORES RECREATIVOS ADULTOS · CONTEÚDO EM REVISÃO',
    ribbon: ['semanas', 'sessões Program', 'níveis de acompanhamento'],
    introKicker: 'O ESPAÇO ENTRE AS PARTIDAS', introTitle: <>VOCÊ JOGA PÁDEL.<br /><em>E COMO TREINA<br />ENTRE AS PARTIDAS?</em></>, intro1: 'A quadra é uma parte do seu jogo. A preparação física pode ajudar a organizar o que você faz entre uma partida e outra, considerando sua rotina, seu tempo e o nível de acompanhamento que escolher.', intro2: 'Guaraní Padel propõe um ciclo de treinamento estruturado para complementar sua prática. Sem promessas de resultados: mais clareza para o seu processo.', journey: 'CONHEÇA O PERCURSO',
    focus: 'A PROPOSTA', bodyTitle: <>O CORPO<br /><em>TAMBÉM JOGA.</em></>, pillars: [['Força','Uma preparação organizada que complementa o trabalho na quadra.'],['Movimento','Deslocamento e controle corporal fazem parte da estrutura prevista.'],['Recuperação','Preparação e recuperação incluídas como material educativo geral.']],
    cycle: 'O CICLO / QUATRO SEMANAS', cycleTitle: <>UM PLANO. QUATRO ETAPAS.<br /><em>SEU RITMO.</em></>, cycleIntro: 'A sequência apresenta a estrutura prevista do ciclo. As orientações completas dependem de revisão profissional antes da entrega.', phaseNames: [['Adaptação','Conheça a estrutura e prepare o ritmo.'],['Força','Uma base para treinar com intenção.'],['Potência e agilidade','A progressão prevista do ciclo.'],['Consolidação','Conclua o ciclo e registre sua experiência.']], cycleFoot: 'ESTRUTURA DO PROGRAMA', cycleDisclaimer: 'A duração indica o ciclo; não garante um resultado físico ou esportivo.',
    material: 'MATERIAIS PREVISTOS', materialTitle: <>UM GUIA PARA<br /><em>CADA ETAPA.</em></>, materialIntro: 'O pacote reúne planejamento, referências de exercícios e registro do processo. Os materiais estão em revisão e ainda não estão disponíveis para compra.', deliverables: [['Guia do atleta','Orientações para entender o ciclo.'],['Plano de quatro semanas','Doze sessões para Program.'],['Biblioteca de exercícios','Fichas previstas para o programa.'],['Preparação e recuperação','Informação geral, sem prescrição individual.'],['Registro de treinamento','Um espaço para anotar sua experiência.']],
    offersTitle: 'TRÊS FORMAS DE ACOMPANHAMENTO', offersHeading: <>ESCOLHA COMO<br /><em>EVOLUIR.</em></>, offersIntro: 'Os preços foram aprovados para um futuro teste comercial. A compra permanece desativada até a conclusão das verificações necessárias.', offerIntros: ['Uma estrutura para treinar por conta própria.','Um plano adaptado ao seu contexto.','Acompanhamento para dar continuidade ao processo.'], offerItems: [['12 sessões organizadas','17 fichas de exercícios','Guia de preparação e recuperação','Registro de treinamento'],['Avaliação inicial','Adaptação à sua rotina e objetivos','Planejamento individual','Check-in ao final do ciclo'],['Avaliação inicial','Planejamento individual','Check-in semanal','Ajustes durante o mês']], offerNotes: ['Para adultos elegíveis com experiência básica de treinamento.','Opção principal proposta. O escopo depende de revisão profissional.','Serviço mensal proposto, sujeito à disponibilidade e ao escopo final.'], featured: 'OPÇÃO PRINCIPAL PROPOSTA', format: 'VER FORMATO', buy: 'COMPRAR PELO WHATSAPP', offerCaption: 'Gs. = guaranis paraguaios. O botão abre uma mensagem com o plano escolhido para consultar os próximos passos. Os preços podem mudar e ainda não há cobranças ativas.',
    selectorKicker: 'ORIENTAÇÃO INICIAL', selectorTitle: <>QUAL NÍVEL DE<br /><em>ACOMPANHAMENTO COMBINA COM VOCÊ?</em></>, selectorIntro: 'Responda a algumas perguntas para comparar as modalidades. É uma orientação comercial, não uma avaliação física ou clínica.',
    professionalKicker: 'SOBRE A PROPOSTA', professionalTitle: <>TREINAMENTO COM<br /><em>CRITÉRIO E CLAREZA.</em></>, professionalText1: 'Cada proposta da Guaraní apresenta seu escopo e sua disponibilidade com clareza. Este programa está em preparação e será disponibilizado após as revisões profissionais e operacionais previstas.', professionalText2: 'O conteúdo não oferece atendimento clínico, tratamento de lesões nem planos nutricionais individuais.',
    faqKicker: 'ANTES DE COMEÇAR', faqTitle: <>PERGUNTAS<br /><em>FREQUENTES.</em></>, faq: [['Para quem foi pensado?','A proposta é voltada a adultos que jogam pádel recreativo. O plano autônomo exige experiência básica de treinamento e passará por critérios de elegibilidade antes de ficar disponível.'],['O programa substitui meu professor ou minhas partidas?','Não. A preparação física busca complementar sua prática de pádel e o trabalho do seu professor.'],['O que recebo no Program?','A versão prevista inclui doze sessões, fichas de exercícios, um guia educativo de preparação e recuperação e um registro de treinamento. O material está em revisão profissional.'],['O que muda entre as três opções?','Program oferece uma estrutura autônoma. Personalized acrescenta avaliação e adaptação individual com check-in final. Coaching propõe acompanhamento mensal, revisão semanal e ajustes.'],['Posso começar hoje ou pagar agora?','Ainda não. A compra está desativada enquanto são concluídas as revisões profissionais, técnicas e operacionais.'],['Serve para tratar uma lesão?','Não é tratamento nem avaliação clínica. Se você tem dor, lesão ou alguma restrição de saúde, consulte um profissional de saúde antes de treinar.']],
    interestLabel: 'GUARANÍ PADEL / EM PREPARAÇÃO', interestTitle: <>SEU PRÓXIMO NÍVEL<br /><em>COMEÇA FORA<br />DA QUADRA.</em></>, interestText: 'Estamos concluindo as revisões profissionais, técnicas e operacionais. Se quiser receber novidades ou consultar quando estará disponível, fale conosco pelo WhatsApp. O site não salva seus dados nem processa pagamentos.', interestCta: 'QUERO RECEBER NOVIDADES',
  } : null;
  const phasesToShow = pt ? phases.map((phase, index) => ({ ...phase, title: text!.phaseNames[index][0], note: text!.phaseNames[index][1] })) : phases;
  const offersToShow = pt ? offers.map((offer, index) => ({ ...offer, intro: text!.offerIntros[index], items: text!.offerItems[index], note: text!.offerNotes[index] })) : offers;
  const programCheckout = commerce('padel-program').checkout;
  const liveFaq: [string, string] = pt
    ? ['Posso começar hoje ou pagar agora?', 'Sim, no plano Program: o pagamento é feito no checkout seguro da Hotmart e o acesso aos materiais chega por e-mail. Personalized e Coaching são contratados pelo WhatsApp.']
    : ['¿Puedo empezar hoy o pagar ahora?', 'Sí, en el plan Program: el pago se hace en el checkout seguro de Hotmart y el acceso a los materiales llega por correo. Personalized y Coaching se contratan por WhatsApp.'];
  const baseFaq = pt ? text!.faq : faqs;
  const faqList = programCheckout ? baseFaq.map((item) => (item[0] === liveFaq[0] ? liveFaq : item)) : baseFaq;
  return (
    <main className="site-shell padel-page">
      <section className="padel-hero">
        <div className="padel-hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> GUARANÍ PÁDEL <span className="eyebrow-divider">·</span> {pt ? text!.eyebrow : 'PERFORMANCE TRAINING'}</p>
          <h1>{pt ? <>{text!.titleStart}<br />{text!.titleMiddle}<br /><em>{text!.titleEnd}</em></> : <>El partido<br />empieza <em>entre</em><br /><em>partidos.</em></>}</h1>
          <p className="padel-hero-lede">{pt ? text!.lede : 'Prepará tu físico entre partidos, con una estructura de cuatro semanas que complementa tu rutina de pádel.'}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#planes" data-commerce-event="cta_click" data-analytics-cta="padel_plans_hero">{pt ? text!.plans : 'Conocé los programas'}</a>
            <a className="text-link" href="#metodo">{pt ? text!.method : 'Cómo funciona'}</a>
          </div>
          <p className="hero-small-note">{programCheckout ? (pt ? 'PARA JOGADORES RECREATIVOS ADULTOS · PROGRAM DISPONÍVEL' : 'PARA JUGADORES RECREATIVOS ADULTOS · PROGRAM DISPONIBLE') : pt ? text!.audience : 'PARA JUGADORES RECREATIVOS ADULTOS · CONTENIDO EN REVISIÓN'}</p>
        </div>
        <div className="padel-hero-visual">
          <Image data-asset-id={damAssets.padel.hero.id} src={damAssets.padel.hero.src} alt={pt ? 'Jogador durante uma partida de pádel em uma quadra coberta' : 'Jugador durante un partido de pádel en una cancha cubierta'} fill priority sizes="(max-width: 800px) 100vw, 54vw" />
          <div className="visual-scrim" />
          <div className="visual-coordinates"><span>{pt ? 'PREPARAÇÃO FÍSICA' : 'PREPARACIÓN FÍSICA'}</span><span>{pt ? 'FORA DA QUADRA' : 'FUERA DE LA CANCHA'}</span></div>
          <div className="visual-stamp" aria-hidden="true"><span>GUARANÍ PADEL</span><span>PARAGUAY</span></div>
        </div>
        <div className="hero-index" aria-hidden="true"></div>
      </section>

      <div className="padel-ribbon" aria-label={pt ? 'Resumo da proposta' : 'Resumen de la propuesta'}>
        <span><b>04</b> {pt ? text!.ribbon[0] : 'semanas'}</span><i />
        <span><b>12</b> {pt ? text!.ribbon[1] : 'sesiones Program'}</span><i />
        <span><b>03</b> {pt ? text!.ribbon[2] : 'niveles de acompañamiento'}</span>
      </div>

      <section className="padel-intro section-frame" id="metodo">
        <div className="section-kicker"><span>01</span><span>{pt ? text!.introKicker : 'EL ESPACIO ENTRE PARTIDOS'}</span></div>
        <div className="intro-grid">
          <h2>{pt ? text!.introTitle : <>Jugás al pádel.<br /><em>¿Y cómo entrenás<br />entre partidos?</em></>}</h2>
          <div className="intro-copy"><p>{pt ? text!.intro1 : 'La cancha es una parte de tu juego. La preparación física puede ayudarte a ordenar lo que hacés entre una partida y la siguiente, en conexión con tu rutina, tus tiempos y el nivel de apoyo que elegís.'}</p><p>{pt ? text!.intro2 : 'Guaraní Padel propone un ciclo de entrenamiento estructurado para complementar tu práctica. Sin promesas de resultados: una dirección más clara para tu proceso.'}</p><a className="inline-arrow" href="#recorrido">{pt ? text!.journey : 'Conocé el recorrido'}</a></div>
        </div>
      </section>

      <section className="padel-between-feature" aria-label={pt ? 'Preparação entre partidas' : 'Preparación entre partidos'}>
        <div className="padel-between-copy">
          <p className="eyebrow">{pt ? 'GUARANÍ PÁDEL / ENTRE AS PARTIDAS' : 'GUARANÍ PADEL / ENTRE PARTIDOS'}</p>
          <h2>{pt ? <>ANTES DO<br /><em>PRÓXIMO PONTO.</em></> : <>Antes del<br /><em>próximo punto.</em></>}</h2>
          <p>{pt ? 'A proposta acompanha o espaço entre partidas com referências para preparar e organizar sua rotina.' : 'La propuesta acompaña el espacio entre partidos con referencias para preparar y ordenar tu rutina.'}</p>
          <span>{pt ? 'Imagem editorial. Não é um tutorial para colocar grip.' : 'Imagen editorial. No es un tutorial para colocar el grip.'}</span>
        </div>
        <figure className="padel-between-image"><Image data-asset-id={damAssets.padel.betweenMatches.id} src={damAssets.padel.betweenMatches.src} alt={pt ? 'Jogador ajustando o grip da raquete antes de entrar em quadra' : 'Jugador ajustando el grip de la pala antes de entrar en cancha'} fill sizes="(max-width: 760px) 100vw, 56vw" /><figcaption>{damAssets.padel.betweenMatches.id} / {pt ? 'PREPARAÇÃO' : 'PREPARACIÓN'}</figcaption></figure>
      </section>

        <section className="principles-band" aria-label={pt ? 'Pilares da preparação' : 'Pilares de preparación'}>
        <div className="principle-lead"><span className="eyebrow">{pt ? text!.focus : 'EL ENFOQUE'}</span><h2>{pt ? text!.bodyTitle : <>El cuerpo<br /><em>también juega.</em></>}</h2></div>
        {(pt ? text!.pillars : [['Fuerza','Una preparación organizada que complementa el trabajo en cancha.'],['Movimiento','Desplazamiento y control corporal forman parte de la estructura prevista.'],['Recuperación','Preparación y recuperación incluidas como material educativo general.']]).map(([title,description],index)=><article key={title}><span>0{index+1} /</span><h3>{title}</h3><p>{description}</p></article>)}
      </section>

      <section className="cycle-section section-frame" id="recorrido">
        <div className="section-kicker"><span>02</span><span>{pt ? text!.cycle : 'EL CICLO / CUATRO SEMANAS'}</span></div>
        <div className="cycle-heading"><h2>{pt ? text!.cycleTitle : <>Un plan. Cuatro etapas.<br /><em>Tu ritmo.</em></>}</h2><p>{programCheckout ? (pt ? 'A sequência apresenta a estrutura do ciclo. As orientações completas chegam com o material do programa.' : 'La secuencia presenta la estructura del ciclo. Las orientaciones completas llegan con el material del programa.') : pt ? text!.cycleIntro : 'La secuencia presenta la estructura prevista del ciclo. Las orientaciones completas están sujetas a revisión profesional antes de su entrega.'}</p></div>
        <div className="cycle-rail">
          {phasesToShow.map((phase) => <article className="cycle-step" key={phase.week}><span className="cycle-week">{pt ? 'SEMANA' : 'SEMANA'} {phase.week}</span><h3>{phase.title}</h3><p>{phase.note}</p></article>)}
        </div>
        <div className="cycle-footnote"><span>{pt ? text!.cycleFoot : 'ESTRUCTURA DE PROGRAMA'}</span><span>{pt ? text!.cycleDisclaimer : 'La duración indica el ciclo; no garantiza un resultado físico o deportivo.'}</span></div>
      </section>

      <section className="deliverables-section">
        <div className="section-frame deliverables-layout">
          <div className="deliverables-intro"><div className="section-kicker"><span>03</span><span>{pt ? text!.material : 'EL MATERIAL PREVISTO'}</span></div><h2>{pt ? text!.materialTitle : <>Una guía para<br /><em>cada paso.</em></>}</h2><p>{programCheckout ? (pt ? 'O pacote reúne planejamento, referências de exercícios e registro do processo. No Program, o acesso chega por e-mail logo após a compra.' : 'El paquete combina planificación, referencias de ejercicio y registro del proceso. En Program, el acceso llega por correo apenas se confirma la compra.') : (pt ? text!.materialIntro : 'El paquete combina planificación, referencias de ejercicio y registro del proceso. Los materiales siguen en revisión y todavía no están disponibles para compra.')}</p></div>
          <div className="deliverable-list">
            {(['START','TRAIN','MOVE','RECOVER','TRACK']).map((label,index)=><div key={label}><span>{label}</span><strong>{pt ? text!.deliverables[index][0] : ['Guía del atleta','Plan de cuatro semanas','Biblioteca de ejercicios','Preparación y recuperación','Registro de entrenamiento'][index]}</strong><small>{pt ? text!.deliverables[index][1] : ['Orientación para entender el ciclo.','Doce sesiones para Program.','Fichas previstas para el programa.','Información general, no prescripción individual.','Un espacio para anotar tu experiencia.'][index]}</small><b>0{index+1}</b></div>)}
          </div>
        </div>
      </section>

      <section className="offer-section section-frame" id="planes">
        <div className="section-kicker"><span>04</span><span>{pt ? text!.offersTitle : 'TRES FORMAS DE ACOMPAÑARTE'}</span></div>
        <div className="offer-heading"><h2>{pt ? text!.offersHeading : <>Elegí cómo<br /><em>evolucionar.</em></>}</h2><p>{programCheckout ? (pt ? 'O Program pode ser comprado agora pelo checkout da Hotmart. Personalized e Coaching são contratados pelo WhatsApp.' : 'Program se compra ahora por el checkout de Hotmart. Personalized y Coaching se contratan por WhatsApp.') : (pt ? text!.offersIntro : 'Los precios están aprobados para una prueba comercial futura. La compra sigue deshabilitada hasta completar los controles correspondientes.')}</p></div>
        <div className="offer-grid">
          {offersToShow.map((offer) => (
            <article className={`offer-card${offer.featured ? ' offer-card-featured' : ''}`} key={offer.slug}>
              <div className="offer-top"><span>{offer.number} / GUARANÍ PADEL</span>{offer.featured && <span className="offer-proposed">{pt ? text!.featured : 'OPCIÓN PRINCIPAL PROPUESTA'}</span>}</div>
              <h3>{offer.name}</h3>
              <p className="offer-intro">{offer.intro}</p>
              <p className="offer-price"><strong>{offer.price}</strong><span>{pt ? offer.period.replace('/ mes','/ mês') : offer.period}</span></p>
              <ul>{offer.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="offer-note">{offer.note}</p>
              <div className="offer-actions">
                {offer.slug === 'padel-program' && programCheckout ? <>
                <a className="button button-gold" href={programCheckout} data-commerce-event="checkout_click" data-product={offer.slug}>{pt ? 'COMPRAR AGORA' : 'Comprar ahora'}</a>
                <a className="button button-outline" href={programWhatsAppLink(offer.name, `${offer.price} ${pt ? offer.period.replace('/ mes','/ mês') : offer.period}`, 'Padel', pt ? 'pt-BR' : 'es-PY')} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-product={offer.slug}>{pt ? 'DÚVIDAS NO WHATSAPP' : 'Consultas por WhatsApp'}</a>
                <Link className="text-link" href={`${pt ? '/pt-br' : ''}/programas/${offer.slug}`} data-commerce-event="offer_select" data-product={offer.slug}>{pt ? text!.format : 'Ver formato'}</Link>
                </> : <>
                  <Link className={offer.featured ? 'button button-gold' : 'button button-outline'} href={`${pt ? '/pt-br' : ''}/programas/${offer.slug}`} data-commerce-event="offer_select" data-product={offer.slug}>{pt ? text!.format : 'Ver formato'}</Link>
                  <a className="button button-whatsapp" href={programWhatsAppLink(offer.name, `${offer.price} ${pt ? offer.period.replace('/ mes','/ mês') : offer.period}`, 'Padel', pt ? 'pt-BR' : 'es-PY')} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-product={offer.slug}>{pt ? text!.buy : 'Comprar por WhatsApp'}</a>
                </>}
              </div>
            </article>
          ))}
        </div>
        <p className="offer-caption">{programCheckout ? (pt ? 'Gs. = guaranis paraguaios. Program: pagamento pela Hotmart, que pode exibir o valor convertido na moeda do seu cartão. Personalized e Coaching: o botão abre o WhatsApp com o plano escolhido.' : 'Gs. = guaraníes paraguayos. Program: pago por Hotmart, que puede mostrar el valor convertido a la moneda de tu tarjeta. Personalized y Coaching: el botón abre WhatsApp con el plan elegido.') : (pt ? text!.offerCaption : 'Gs. = guaraníes paraguayos. El botón abre WhatsApp con el plan elegido para consultar los próximos pasos. Los precios pueden revisarse y todavía no hay cobros activos.')}</p>
      </section>

      <section className="selector-section">
        <div className="section-frame"><div className="section-kicker"><span>05</span><span>{pt ? text!.selectorKicker : 'UNA ORIENTACIÓN INICIAL'}</span></div><div className="selector-intro"><h2>{pt ? text!.selectorTitle : <>¿Qué nivel de apoyo<br /><em>te queda mejor?</em></>}</h2><p>{pt ? text!.selectorIntro : 'Respondé unas preguntas para comparar las modalidades. Es una orientación comercial, no una evaluación física ni clínica.'}</p></div></div>
        <ProgramSelector locale={locale} />
      </section>

      <section className="professional-section section-frame">
        <div className="section-kicker"><span>06</span><span>{pt ? text!.professionalKicker : 'SOBRE LA PROPUESTA'}</span></div>
        <div className="professional-layout"><div><p className="eyebrow">GUARANÍ PERFORMANCE LAB</p><h2>{pt ? text!.professionalTitle : <>Una propuesta<br /><em>con criterio.</em></>}</h2></div><div><p>{programCheckout ? (pt ? 'Cada proposta da Guaraní apresenta seu escopo e sua disponibilidade com clareza. O Program já está disponível; Personalized e Coaching são combinados pelo WhatsApp conforme disponibilidade.' : 'Cada propuesta de Guaraní comunica con claridad su alcance y disponibilidad. Program ya está disponible; Personalized y Coaching se coordinan por WhatsApp según disponibilidad.') : pt ? text!.professionalText1 : 'Cada propuesta de Guaraní comunica con claridad su alcance y disponibilidad. Este programa está en preparación y se presentará una vez completadas las revisiones profesionales y operativas previstas.'}</p><p>{pt ? text!.professionalText2 : 'El contenido no ofrece atención clínica, tratamiento de lesiones ni planes nutricionales individuales.'}</p></div></div>
      </section>

      <section className="faq-section section-frame" id="preguntas">
        <div className="section-kicker"><span>07</span><span>{pt ? text!.faqKicker : 'ANTES DE EMPEZAR'}</span></div><div className="faq-layout"><h2>{pt ? text!.faqTitle : <>Preguntas<br /><em>frecuentes.</em></>}</h2><div className="faq-list">{faqList.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div>
      </section>

      <section className="interest-section" id="interes">
        <p className="eyebrow">{programCheckout ? (pt ? 'GUARANÍ PADEL / ENTRE PARTIDAS' : 'GUARANÍ PADEL / ENTRE PARTIDOS') : pt ? text!.interestLabel : 'GUARANÍ PADEL / EN PREPARACIÓN'}</p><h2>{pt ? text!.interestTitle : <>Tu próximo nivel<br /><em>empieza fuera<br />de la cancha.</em></>}</h2>
        <p>{programCheckout ? (pt ? 'Comece hoje com o Program: o pagamento é feito no checkout seguro da Hotmart e o acesso chega por e-mail. Se tiver dúvidas, fale conosco pelo WhatsApp.' : 'Empezá hoy con Program: el pago se hace en el checkout seguro de Hotmart y el acceso llega por correo. Si tenés dudas, escribinos por WhatsApp.') : pt ? text!.interestText : 'Estamos completando la revisión profesional, técnica y operativa. Si querés recibir novedades o consultar cuándo se habilita, escribinos por WhatsApp. El sitio no guarda tus datos ni procesa pagos.'}</p>
        {programCheckout && <a className="button button-gold" href={programCheckout} data-commerce-event="checkout_click" data-product="padel-program">{pt ? 'COMPRAR PROGRAM' : 'Comprar Program'}</a>}
        <a className="button button-light" href={verticalInterestLink('Padel', undefined, pt ? 'pt-BR' : 'es-PY')} target="_blank" rel="noreferrer" data-commerce-event="whatsapp_click" data-category="padel">{programCheckout ? (pt ? 'DÚVIDAS NO WHATSAPP' : 'Consultas por WhatsApp') : pt ? text!.interestCta : 'Quiero recibir novedades'}</a>
        <span className="interest-signoff">{pt ? 'SEU POTENCIAL. EM EVOLUÇÃO.' : 'TU POTENCIAL. EN EVOLUCIÓN.'}</span>
      </section>
    </main>
  );
}
