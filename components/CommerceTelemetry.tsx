'use client';
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {products} from '../lib/catalog';
const slugs=new Set<string>(products.map(p=>p.slug));
const categories=new Set(['padel','gym','academy']);
type EventName='landing_view'|'product_view'|'offer_select'|'recommendation_complete'|'checkout_click'|'whatsapp_click';
type Context={product?:string;category?:string};
const productRequired=new Set<EventName>(['product_view','offer_select','recommendation_complete','checkout_click','whatsapp_click']);
export function trackCommerce(event:EventName,context:Context={}){
 if(typeof window==='undefined')return;
 const product=context.product&&slugs.has(context.product)?context.product:undefined;
 const category=context.category&&categories.has(context.category)?context.category:undefined;
 if(productRequired.has(event)&&!product)return;
 if(event==='landing_view'&&!category)return;
 // In-process only. No storage, network, answer values, contact details, or advertising SDK.
 window.dispatchEvent(new CustomEvent('guarani:commerce',{detail:{schemaVersion:1,event,product,category}}));
}
export default function CommerceTelemetry(){
 const pathname=usePathname();const last=useRef<string|null>(null);
 useEffect(()=>{
  if(last.current===pathname)return;last.current=pathname;
  const parts=pathname.split('/').filter(Boolean);
  if(parts.length===1&&categories.has(parts[0]))trackCommerce('landing_view',{category:parts[0]});
  if(parts.length===2&&parts[0]==='programas'&&slugs.has(parts[1]))trackCommerce('product_view',{product:parts[1]});
 },[pathname]);
 useEffect(()=>{
  const click=(e:MouseEvent)=>{
   if(!(e.target instanceof Element))return;
   const link=e.target.closest('a[data-commerce-event][data-product]');
   if(!link)return;
   const name=link.getAttribute('data-commerce-event');
   const product=link.getAttribute('data-product')||undefined;
   if(name==='offer_select'||name==='checkout_click'||name==='whatsapp_click')trackCommerce(name,{product});
  };
  document.addEventListener('click',click);
  return ()=>document.removeEventListener('click',click);
 },[]);
 return null;
}
