'use client';
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {products} from '../lib/catalog';
import {metaTrack} from '../lib/meta-pixel';
const slugs=new Set<string>(products.map(p=>p.slug));
const categories=new Set(['padel','gym','combat','academy']);
const gtmId=process.env.NEXT_PUBLIC_GTM_ID;
const analyticsEnabled=process.env.NEXT_PUBLIC_ANALYTICS_ENABLED==='true'&&!!gtmId&&/^GTM-[A-Z0-9]+$/.test(gtmId);
type EventName='page_view'|'landing_view'|'product_view'|'offer_select'|'recommendation_complete'|'checkout_click'|'whatsapp_click'|'cta_click';
type Context={product?:string;category?:string;page_path?:string;cta?:string};
const productRequired=new Set<EventName>(['product_view','offer_select','recommendation_complete','checkout_click']);
export function trackCommerce(event:EventName,context:Context={}){
 if(typeof window==='undefined')return;
 const product=context.product&&slugs.has(context.product)?context.product:undefined;
 const category=context.category&&categories.has(context.category)?context.category:undefined;
 if(productRequired.has(event)&&!product)return;
 if(event==='whatsapp_click'&&!product&&!category)return;
 if(event==='landing_view'&&!category)return;
 const allowedCtas=new Set(['home_padel_hero','home_gym_vertical','home_combat_vertical','home_academy_teaser','padel_plans_hero','padel_recommendation']);
 const cta=context.cta&&allowedCtas.has(context.cta)?context.cta:undefined;
 if(event==='cta_click'&&!cta)return;
 const detail={schemaVersion:1,event,product,category,page_path:context.page_path,cta};
 // Keep analytics inert until an explicit, valid GTM ID and enable flag are configured.
 if(analyticsEnabled){
  const dataLayer=(window as Window & {dataLayer?:Record<string,unknown>[]}).dataLayer??=[];
  (window as Window & {dataLayer?:Record<string,unknown>[]}).dataLayer=dataLayer;
  const eventName:Record<EventName,string>={page_view:'page_view',landing_view:'gpl_landing_view',product_view:'view_item',offer_select:'select_item',recommendation_complete:'gpl_recommendation_complete',checkout_click:'gpl_checkout_click',whatsapp_click:'gpl_whatsapp_click',cta_click:'gpl_cta_click'};
  const {event:appEvent,...payload}=detail;
  const item=product?products.find(p=>p.slug===product):undefined;
  if(item&&(event==='product_view'||event==='offer_select'))dataLayer.push({ecommerce:null});
  dataLayer.push({event:eventName[event],gpl_event:appEvent,...payload,...(item&&(event==='product_view'||event==='offer_select')?{ecommerce:{items:[{item_id:item.slug,item_name:item.name,item_category:item.category}]}}:{})});
 }
 // Meta Pixel: solo PageView, Lead (WhatsApp) e InitiateCheckout, con slug/categoría pública.
 if(event==='page_view')metaTrack('PageView');
 if(event==='whatsapp_click')metaTrack('Lead',product?{content_name:product,content_category:products.find(p=>p.slug===product)?.category}:{content_category:category});
 if(event==='checkout_click'&&product)metaTrack('InitiateCheckout',{content_ids:[product],content_type:'product',content_name:product});
 // Local event remains useful for previews and QA. Never include selector answers or personal data.
 window.dispatchEvent(new CustomEvent('guarani:commerce',{detail}));
}
export default function CommerceTelemetry(){
 const pathname=usePathname();const last=useRef<string|null>(null);
 useEffect(()=>{
  if(last.current===pathname)return;last.current=pathname;
  trackCommerce('page_view',{page_path:pathname});
  const parts=pathname.replace(/^\/pt-br(?=\/|$)/,'').split('/').filter(Boolean);
  if(parts.length===1&&categories.has(parts[0]))trackCommerce('landing_view',{category:parts[0]});
  if(parts.length===2&&parts[0]==='programas'&&slugs.has(parts[1]))trackCommerce('product_view',{product:parts[1]});
 },[pathname]);
 useEffect(()=>{
  const click=(e:MouseEvent)=>{
   if(!(e.target instanceof Element))return;
   const link=e.target.closest('a[data-commerce-event]');
   if(!link)return;
   const name=link.getAttribute('data-commerce-event');
   const product=link.getAttribute('data-product')||undefined;
   const category=link.getAttribute('data-category')||undefined;
   const cta=link.getAttribute('data-analytics-cta')||undefined;
   if(name==='offer_select'||name==='checkout_click')trackCommerce(name,{product});
   if(name==='whatsapp_click')trackCommerce(name,{product,category});
   if(name==='cta_click')trackCommerce(name,{cta});
  };
  document.addEventListener('click',click);
  return ()=>document.removeEventListener('click',click);
 },[]);
 return null;
}
