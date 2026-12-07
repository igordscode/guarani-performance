import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import CommerceTelemetry from '../components/CommerceTelemetry';
import GoogleTagManager from '../components/GoogleTagManager';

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
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <CommerceTelemetry />
        <GoogleTagManager />
        <header className="site-header">
          <Link className="brand-lockup" href="/" aria-label="Guaraní Performance Lab, inicio">
            <Image src="/images/guarani-wordmark.webp" alt="Guaraní Performance Lab" width={240} height={80} priority />
          </Link>
          <nav className="site-nav" aria-label="Navegación principal">
            <Link href="/padel">Padel</Link>
            <Link href="/gym">Gym</Link>
            <Link href="/combat">Combat</Link>
            <Link href="/academy">Academy</Link>
          </nav>
          <Link className="header-cta" href="/padel#planes">Explorar <span aria-hidden="true">↗</span></Link>
        </header>
        <div id="contenido" tabIndex={-1}>{children}</div>
        <footer className="site-footer">
          <div className="footer-top">
            <Link href="/" className="footer-wordmark">GUARANÍ <span>PERFORMANCE LAB</span></Link>
            <p>Tu potencial.<br /><em>En evolución.</em></p>
          </div>
          <div className="footer-bottom"><span>ENTRENAMIENTO. CIENCIA. RENDIMIENTO.</span><span>PARAGUAY</span><span>© GUARANÍ PERFORMANCE LAB</span></div>
        </footer>
      </body>
    </html>
  );
}
