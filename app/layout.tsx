import type { Metadata } from 'next';
import './globals.css';
import CommerceTelemetry from '../components/CommerceTelemetry';
export const metadata: Metadata = {title:'Guarani Performance Lab',description:'Entrenamiento con método. Rendimiento con propósito.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es-PY"><body><CommerceTelemetry/><header><a className="brand" href="/">GUARANI <small>PERFORMANCE LAB</small></a><nav><a href="/padel">Padel</a><a href="/gym">Gym</a><a href="/academy">Academy</a></nav></header>{children}<footer>GUARANI PERFORMANCE LAB · Paraguay<br/>Entrenamiento y educación deportiva.</footer></body></html>}