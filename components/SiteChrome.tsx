'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const portuguese = pathname === '/pt-br' || pathname.startsWith('/pt-br/');
  const localPath = portuguese ? pathname.replace(/^\/pt-br(?=\/|$)/, '') || '/' : pathname;
  const path = localPath || '/';
  const prefix = portuguese ? '/pt-br' : '';
  const spanishHref = path;
  const portugueseHref = `/pt-br${path === '/' ? '' : path}`;

  useEffect(() => {
    document.documentElement.lang = portuguese ? 'pt-BR' : 'es-PY';
  }, [portuguese]);

  return <>
    <a className="skip-link" href="#contenido">{portuguese ? 'Pular para o conteúdo' : 'Saltar al contenido'}</a>
    <header className="site-header">
      <Link className="brand-lockup" href={prefix || '/'} aria-label={portuguese ? 'Guaraní Performance Lab, início' : 'Guaraní Performance Lab, inicio'}>
        <Image src="/images/guarani-wordmark.webp" alt="Guaraní Performance Lab" width={240} height={80} priority />
      </Link>
      <nav className="site-nav" aria-label={portuguese ? 'Navegação principal' : 'Navegación principal'}>
        <Link href={`${prefix}/padel`}>{portuguese ? 'Pádel' : 'Padel'}</Link>
        <Link href={`${prefix}/gym`}>Gym</Link>
        <Link href={`${prefix}/combat`}>{portuguese ? 'Combate' : 'Combat'}</Link>
        <Link href={`${prefix}/academy`}>{portuguese ? 'Academia' : 'Academy'}</Link>
      </nav>
      <div className="site-tools">
        <Link className="header-cta" href={`${prefix}/padel#planes`}>{portuguese ? 'Programas' : 'Programas'}</Link>
        <nav className="language-switch" aria-label={portuguese ? 'Idioma' : 'Idioma'}>
          <Link href={spanishHref} hrefLang="es-PY" lang="es-PY" aria-current={!portuguese ? 'page' : undefined}>ES</Link>
          <Link href={portugueseHref} hrefLang="pt-BR" lang="pt-BR" aria-current={portuguese ? 'page' : undefined}>PT-BR</Link>
        </nav>
      </div>
    </header>
    <div id="contenido" tabIndex={-1}>{children}</div>
    <footer className="site-footer">
      <div className="footer-top">
        <Link href={prefix || '/'} className="footer-wordmark">GUARANÍ <span>PERFORMANCE LAB</span></Link>
        <p>{portuguese ? <>Seu potencial.<br /><em>Em evolução.</em></> : <>Tu potencial.<br /><em>En evolución.</em></>}</p>
      </div>
      <div className="footer-bottom"><span>{portuguese ? 'TREINAMENTO. CIÊNCIA. DESEMPENHO.' : 'ENTRENAMIENTO. CIENCIA. RENDIMIENTO.'}</span><span>{portuguese ? 'BRASIL · PARAGUAI' : 'PARAGUAY'}</span><span>© GUARANÍ PERFORMANCE LAB</span></div>
    </footer>
  </>;
}
