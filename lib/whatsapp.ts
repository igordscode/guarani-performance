const whatsappNumber = '595973624059';
export type WhatsAppLocale = 'es-PY' | 'pt-BR';

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function verticalInterestLink(vertical: string, topic?: string, locale: WhatsAppLocale = 'es-PY') {
  if (locale === 'pt-BR') {
    const subject = topic ? ` na modalidade ${vertical}, sobre ${topic}` : ` na modalidade ${vertical}`;
    return whatsappLink(`Olá, quero registrar meu interesse${subject} e receber novidades sobre o lançamento. Você pode me manter informado?`);
  }
  const subject = topic ? ` en ${vertical}, sobre ${topic}` : ` en ${vertical}`;
  return whatsappLink(`Hola, quiero dejar registrado mi interés${subject} y recibir novedades sobre su lanzamiento. ¿Me podés mantener al tanto?`);
}

export function verticalQuestionLink(vertical: string, locale: WhatsAppLocale = 'es-PY') {
  if (locale === 'pt-BR') return whatsappLink(`Olá, tenho uma dúvida sobre os planos de Guaraní ${vertical}.`);
  return whatsappLink(`Hola, tengo una consulta sobre los planes de Guaraní ${vertical}.`);
}

export function programWhatsAppLink(name: string, details: string, vertical = 'Padel', locale: WhatsAppLocale = 'es-PY') {
  if (locale === 'pt-BR') return whatsappLink(`Olá, tenho interesse no plano ${name} de Guaraní ${vertical} (${details}). Quero consultar a disponibilidade e os próximos passos para contratar.`);
  return whatsappLink(`Hola, me interesa el plan ${name} de Guaraní ${vertical} (${details}). Quiero consultar disponibilidad y próximos pasos para contratarlo.`);
}
