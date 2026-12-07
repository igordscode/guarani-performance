export type SessionKind={id:string;title:string};
export type CalendarSession={id:string;week:number;position:number;kind:SessionKind};
export type ProgramStructure={id:string;title:string;weeks:number;sessionKinds:readonly SessionKind[];status:'preview'};
export const padelPreview:ProgramStructure={id:'padel-program',title:'Padel Performance Program',weeks:4,status:'preview',sessionKinds:[{id:'A',title:'Sesión A'},{id:'B',title:'Sesión B'},{id:'C',title:'Sesión C'}]};
export function buildCalendar(program:ProgramStructure):CalendarSession[]{
 return Array.from({length:program.weeks},(_,w)=>program.sessionKinds.map((kind,i)=>({id:program.id+'-w'+(w+1)+'-'+kind.id,week:w+1,position:w*program.sessionKinds.length+i+1,kind}))).flat();
}
