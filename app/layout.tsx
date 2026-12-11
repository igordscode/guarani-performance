import type { Metadata } from 'next';
import './globals.css';
import CommerceTelemetry from '../components/CommerceTelemetry';
import GoogleTagManager from '../components/GoogleTagManager';
import Script from 'next/script';
import { metaPixelBootstrap, metaPixelId } from '../lib/meta-pixel';
import SiteChrome from '../components/SiteChrome';

export const metadata: Metadata = {
  title: { default: 'Guaraní Performance Lab | Tu potencial. En evolución.', template: '%s | Guaraní Performance Lab' },
  description: 'Entrenamiento, ciencia y rendimiento. Preparación física para tu deporte y tus objetivos.',
  openGraph: {
    title: 'Guaraní Performance Lab',
    description: 'Tu potencial. En evolución.',
    type: 'website',
    locale: 'es_PY',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PY">
      <body>
        <CommerceTelemetry />
        <GoogleTagManager />
        {metaPixelId && (
          <>
            {/* Meta Pixel: se carga antes de hidratar; el PageView lo envía CommerceTelemetry en cada ruta. */}
            <Script id="meta-pixel" strategy="beforeInteractive">{metaPixelBootstrap(metaPixelId)}</Script>
            <noscript>
              <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`} />
            </noscript>
          </>
        )}
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
