import type { Metadata } from 'next';
import TrainingCalendar from '../../../../components/TrainingCalendar';
export const metadata: Metadata = { title: 'Calendário | Guaraní Performance Lab', robots: { index: false, follow: true } };
export default function PortugueseTrainingPreview() { return <TrainingCalendar locale="pt-BR" />; }
