import type {Metadata} from 'next';
import TrainingCalendar from '../../../components/TrainingCalendar';
export const metadata:Metadata={title:'Calendario | Guarani Performance Lab',robots:{index:false,follow:true}};
export default function Page(){return <TrainingCalendar/>}
