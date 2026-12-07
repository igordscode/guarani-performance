const whatsappNumber = '595973624059';

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function verticalInterestLink(vertical: string, topic?: string) {
  const subject = topic ? ` en ${vertical}, sobre ${topic}` : ` en ${vertical}`;
  return whatsappLink(`Hola, quiero dejar registrado mi interés${subject} y recibir novedades sobre su lanzamiento. ¿Me podés mantener al tanto?`);
}

export function programWhatsAppLink(name: string, details: string, vertical = 'Padel') {
  return whatsappLink(`Hola, me interesa el plan ${name} de Guaraní ${vertical} (${details}). Quiero consultar disponibilidad y próximos pasos para contratarlo.`);
}
