import Script from 'next/script';

const containerId=process.env.NEXT_PUBLIC_GTM_ID;
const enabled=process.env.NEXT_PUBLIC_ANALYTICS_ENABLED==='true'&&!!containerId&&/^GTM-[A-Z0-9]+$/.test(containerId);

export default function GoogleTagManager(){
  if(!enabled||!containerId)return null;
  return <Script id="google-tag-manager" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${containerId}');`}</Script>;
}
