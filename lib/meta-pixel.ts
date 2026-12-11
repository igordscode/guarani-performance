// Meta Pixel (Guaraní Performance Lab). Solo eventos de marketing del sitio público:
// PageView, Lead (clic a WhatsApp) e InitiateCheckout (clic a checkout). Nunca datos personales,
// respuestas del selector ni nada de salud/entrenamiento. Sin advanced matching.
// NEXT_PUBLIC_META_PIXEL_ID sobrescribe el ID; "off" desactiva el pixel.
export const META_PIXEL_FALLBACK_ID = '3322221171299968';
const raw = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '').trim();
export const metaPixelId: string | null = raw.toLowerCase() === 'off' ? null : /^\d{10,20}$/.test(raw) ? raw : META_PIXEL_FALLBACK_ID;

type Fbq = (...args: unknown[]) => void;
type MetaEvent = 'PageView' | 'Lead' | 'InitiateCheckout';
type MetaParams = { content_name?: string; content_category?: string; content_ids?: string[]; content_type?: 'product' };

export function metaTrack(event: MetaEvent, params?: MetaParams) {
  if (!metaPixelId || typeof window === 'undefined') return;
  const fbq = (window as Window & { fbq?: Fbq }).fbq;
  if (typeof fbq !== 'function') return;
  if (params && Object.keys(params).length) fbq('track', event, params);
  else fbq('track', event);
}

// Snippet oficial de Meta, con: autoConfig desactivado (sin eventos automáticos),
// disablePushState (los PageView los envía el sitio en cada cambio de ruta) y sin PageView inicial.
export function metaPixelBootstrap(id: string) {
  return `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq.disablePushState=true;fbq('set','autoConfig',false,'${id}');fbq('init','${id}');`;
}
