import type { Metadata } from 'next';
import './globals.css';
import CommerceTelemetry from '../components/CommerceTelemetry';
import GoogleTagManager from '../components/GoogleTagManager';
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
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
