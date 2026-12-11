import {products} from './catalog';
type Slug=typeof products[number]['slug'];
type Offer={approved:boolean;checkoutUrl?:string;whatsapp?:string};

// Checkout Hotmart do Padel Program. Fail-closed: sem URL válida de pay.hotmart.com,
// o site continua só com WhatsApp. A URL pode vir do código (HOTMART_PADEL_PROGRAM)
// ou da variável NEXT_PUBLIC_HOTMART_PADEL_PROGRAM_URL na Vercel.
const HOTMART_PADEL_PROGRAM='https://pay.hotmart.com/Q108838657Q?checkoutMode=10';
const padelProgramCheckout=process.env.NEXT_PUBLIC_HOTMART_PADEL_PROGRAM_URL||HOTMART_PADEL_PROGRAM;

const offers:Partial<Record<Slug,Offer>>={
 'padel-program':{approved:true,checkoutUrl:padelProgramCheckout||undefined},
};
const allowedCheckoutHosts=new Set(['pay.hotmart.com']);
export function commerce(slug:Slug){
 const p=products.find(x=>x.slug===slug)!;
 const o=offers[slug];
 let checkout:string|undefined;
 if(o?.approved&&p.price!==null&&o.checkoutUrl){try{const u=new URL(o.checkoutUrl);if(u.protocol==='https:'&&!u.username&&!u.password&&allowedCheckoutHosts.has(u.hostname))checkout=u.href}catch{}}
 const whatsapp=o?.approved&&o.whatsapp&&/^595\d{9}$/.test(o.whatsapp)?'https://wa.me/'+o.whatsapp+'?text='+encodeURIComponent('Hola, quisiera información sobre '+p.name+'.'):undefined;
 return {checkout,whatsapp,available:Boolean(checkout||whatsapp)};
}
