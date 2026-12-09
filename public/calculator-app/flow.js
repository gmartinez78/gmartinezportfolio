// Pure questionnaire rules, shared by the interface and regression tests.
export const labels={profile:'Tu experiencia',market:'Tu tarifa',quote:'El encargo',hours:'Tu tiempo',technology:'Uso de IA',tools:'Suscripciones',usage:'Consumo',currency:'Precio y moneda',review:'Resumen'};
export const newFlow=()=>({level:'',market:'',rateHelp:'',confirmedRate:false,ai:'',subscriptions:'',extra:'',profitability:false,extras:false,hoursConfirmed:false,rateBasis:''});
export function stepsFor(f){return ['profile','market','quote','hours','technology',...(f.ai==='yes'&&f.subscriptions==='yes'?['tools']:[]),...(f.ai==='yes'&&['tokens','units','both'].includes(f.extra)?['usage']:[]),'currency','review'];}
export function applicableUsage(f,u){return f.ai==='yes'&&(f.extra==='both'||f.extra===u.type);}
export function effectiveState(s){const f=s.flow;return {...s,internal:f.profitability?s.internal:0,mode:f.profitability?s.mode:'hourly',overhead:f.profitability?s.overhead:0,direct:f.extras?s.direct:0,reserve:f.extras?s.reserve:0,fxFee:f.ai==='yes'?s.fxFee:0,paymentCurrency:f.ai==='yes'?s.paymentCurrency:s.quoteCurrency,tools:f.ai==='yes'&&f.subscriptions==='yes'?s.tools:[],custom:f.ai==='yes'&&f.subscriptions==='yes'?s.custom:[],usage:s.usage.filter(u=>applicableUsage(f,u))};}
const positive=v=>v!==''&&v!==null&&Number.isFinite(Number(v))&&Number(v)>0;
const nonnegative=v=>v!==''&&v!==null&&Number.isFinite(Number(v))&&Number(v)>=0;
export function stepError(id,s){const f=s.flow;
 if(id==='profile'&&(!f.level||!f.market))return 'Elige tu nivel de experiencia y el mercado del cliente.';
 if(id==='market'&&(!f.rateHelp||!positive(s.rate)||!f.confirmedRate))return 'Indica o acepta una tarifa mayor que cero y confirma que la usarás para este encargo.';
 if(id==='quote'){
  if(!s.service)return 'Selecciona el servicio que vas a entregar.';
  if(!s.project.trim()||!s.brief.trim())return 'Añade un nombre de proyecto y los límites de la entrega.';
  if(![s.qty,s.formats].every(v=>positive(v)&&Number.isInteger(Number(v)))||!nonnegative(s.rounds)||!Number.isInteger(Number(s.rounds)))return 'Revisa cantidades, formatos o entornos y rondas: deben ser números enteros válidos.';
 }
 if(id==='hours'&&(!s.hours.every(nonnegative)||s.hours.reduce((n,h)=>n+Number(h),0)<=0||!f.hoursConfirmed))return 'Completa las horas (0 si una fase no aplica) y confirma que corresponden al alcance definido.';
 if(id==='technology'){
  if(!f.ai)return 'Indica si vas a utilizar IA en este encargo.';
  if(f.ai==='yes'&&(!f.subscriptions||!f.extra))return 'Indica si asignarás suscripciones y si hay consumo adicional.';
 }
 if(id==='tools'&&!s.tools.some(r=>r.plan!=='none')&&!s.custom.length)return 'Selecciona al menos un plan o vuelve a Uso de IA y elige no asignar suscripciones.';
 if(id==='tools'){
  const active=s.tools.filter(r=>r.plan!=='none');
  if([...active,...s.custom].some(r=>!nonnegative(r.allocation)||Number(r.allocation)>100))return 'Indica qué porcentaje de cada cuota corresponde al proyecto (0–100 %).';
  if(s.custom.some(r=>!r.name.trim()||!nonnegative(r.amount)))return 'Completa el nombre y el importe de las suscripciones personalizadas.';
 }
 if(id==='usage'){
  const rows=s.usage.filter(u=>applicableUsage(f,u));
  if(!rows.length)return 'Añade el consumo adicional o vuelve a Uso de IA y selecciona que no hay consumo adicional.';
  if(rows.some(r=>!r.name?.trim()||!nonnegative(r.covered)||(r.type==='tokens'?![r.input,r.output,r.inputRate,r.outputRate].every(nonnegative):![r.quantity,r.price].every(nonnegative))))return 'Completa el proveedor, las cantidades y las tarifas del consumo activado.';
  if(f.extra==='both'&&(!rows.some(u=>u.type==='tokens')||!rows.some(u=>u.type==='units')))return 'Añade al menos una fila de tokens y otra por unidad, o cambia el tipo de consumo.';
 }
 if(id==='currency'&&f.profitability&&!positive(s.internal))return 'Introduce tu coste interno por hora para calcular rentabilidad.';
 return '';
}
export function firstIncomplete(s){return stepsFor(s.flow).find(id=>id!=='review'&&stepError(id,s))||null;}
export function suggestion(f){
 if(f.level==='junior')return null;
 if(f.market==='es'&&['senior','lead','director'].includes(f.level))return {amount:f.level==='senior'?75:95,currency:'EUR',text:f.level==='senior'?'65–90 EUR/h · propuesta de posicionamiento senior':'85–110 EUR/h · propuesta para dirección y mayor responsabilidad',basis:'Hipótesis comercial para probar en España; no es una media de mercado. Valídala con costes, alcance y presupuestos aceptados.'};
 const amount={mid:55,senior:75,lead:90,director:104}[f.level];
 return amount?{amount,currency:'USD',text:`${amount} USD/h · referencia UX ${f.level}`,basis:'YunoJuno 2026: media por nivel en EE. UU., con datos 2024–2025. No es una tarifa local para otros mercados ni una prima por usar IA.'}:null;
}
