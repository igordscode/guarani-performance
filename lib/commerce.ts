import {products} from './catalog';
type Slug=typeof products[number]['slug'];
type Offer={approved:boolean;checkoutUrl?:string;whatsapp?:string};
const offers:Partial<Record<Slug,Offer>>={};
export function commerce(slug:Slug){
 const p=products.find(x=>x.slug===slug)!;
 const o=offers[slug];
 let checkout:string|undefined;
 if(o?.approved&&p.price!==null&&o.checkoutUrl){try{const u=new URL(o.checkoutUrl);if(u.protocol==='https:'&&!u.username&&!u.password)checkout=u.href}catch{}}
 const whatsapp=o?.approved&&o.whatsapp&&/^595\d{9}$/.test(o.whatsapp)?'https://wa.me/'+o.whatsapp+'?text='+encodeURIComponent('Hola, quisiera información sobre '+p.name+'.'):undefined;
 return {checkout,whatsapp,available:Boolean(checkout||whatsapp)};
}
