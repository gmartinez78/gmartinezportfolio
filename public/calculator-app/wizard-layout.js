// Assemble focused steps while preserving all calculator inputs and event handlers.
const $ = selector => document.querySelector(selector);
const make = (tag, className = '') => Object.assign(document.createElement(tag), {className});
const panel = id => { const el=make('section','tab-panel'); el.id=`tab-${id}`; el.hidden=true; $('.content').append(el); return el; };
const fold = (title, nodes) => {const el=make('details','advanced'); const summary=make('summary');summary.textContent=title;el.append(summary);nodes.forEach(node=>el.append(node));return el;};

$('#tab-quote .card-title h2').textContent='Define el encargo';
const hours = $('#stages').closest('.card');
const consumption = $('#usage-list').closest('.card');
const rules = $('#mode-help').closest('.card');
const market = $('#tab-market');
const benchmark = market.children[1];
market.insertBefore(hours, benchmark);
market.append(fold('Ver referencias de mercado y metodología', [benchmark]));
const rateCard = market.querySelector('.rate-card');
const optionalRateNodes = [];
let node = rateCard.querySelector('.rate-picks');
while(node){const next=node.nextElementSibling;optionalRateNodes.push(node);node=next;}
rateCard.append(fold('Afinar mi tarifa y mi coste interno',optionalRateNodes));
panel('usage').append(consumption);
const currency = $('#tab-currency');
const rates = $('#fx-rows').closest('.table-wrap');
const rateNodes = [rates, rates.nextElementSibling, rates.nextElementSibling.nextElementSibling];
currency.firstElementChild.append(fold('Revisar o editar las tasas de cambio',rateNodes));
currency.append(rules);
const review = panel('review');
const scope = make('div','card');scope.innerHTML='<p class="eyebrow">ANTES DE COMPARTIR</p><h2>Revisa lo que vas a entregar</h2><div id="review-scope"></div>';
review.append(scope,$('.summary'));
const summary = review.querySelector('.summary');
const breakdown = $('#breakdown');
const margin = summary.querySelector('.margin-box');
const toolSummary = summary.querySelector('.tool-summary');
const costDetails=fold('Ver costes internos y rentabilidad',[breakdown,margin,toolSummary]);
summary.insertBefore(costDetails,$('#export'));

$('.sidebar').innerHTML='<nav class="steps" aria-label="Pasos del presupuesto">'+[
 ['quote','Alcance'],['market','Tiempo y tarifa'],['tools','Herramientas'],['usage','Consumo'],['currency','Moneda y precio'],['review','Resumen']
].map(([id,label],i)=>`<button class="nav" data-tab="${id}"><span class="step-number" aria-hidden="true">${i+1}</span><span>${label}</span></button>`).join('')+'</nav>';
$('.page-heading .outline-tag').remove();
const progress=make('div','wizard-progress');progress.innerHTML='<div id="step-progress" role="progressbar" aria-label="Paso del presupuesto" aria-valuemin="1" aria-valuemax="6"><span></span></div>';
$('.page-heading').before(progress);
const controls=make('div','wizard-controls');
controls.innerHTML='<button class="secondary" id="wizard-prev" data-tab="quote">Anterior</button><div class="wizard-running"><span>Estimación provisional</span><strong id="wizard-estimate" aria-live="polite"></strong><small id="wizard-feedback"></small></div><button class="primary" id="wizard-next" data-tab="market">Continuar</button>';
$('.workspace').after(controls);
$('#page-title').tabIndex=-1;
$('.lab-tag').textContent='Prueba · paso a paso';

// Progressive onboarding: experience before rate; scope before hours.
const profile=panel('profile');
profile.innerHTML=`<div class="card"><h2>¿Desde qué experiencia presupuestas?</h2><p class="helper">Elige el nivel que describe tu trabajo. No asignamos una tarifa solo por usar IA.</p><label>Nivel de experiencia<select id="experience" data-flow="level"><option value="">Selecciona tu nivel</option><option value="junior">Inicial · trabajo con acompañamiento</option><option value="mid">Intermedio · proyectos con autonomía</option><option value="senior">Senior · diseño y decisiones de principio a fin</option><option value="lead">Lead · dirección y coordinación de equipos</option><option value="director">Dirección · estrategia y responsabilidad organizativa</option></select></label><label>Mercado principal del cliente<select id="client-market" data-flow="market"><option value="">Selecciona el mercado</option><option value="es">España</option><option value="us">Estados Unidos</option><option value="other">Otro mercado / internacional</option></select></label><p class="hint">Las referencias orientan; tu tarifa depende también de tus costes, especialidad y responsabilidad.</p></div>`;
const time=panel('hours');time.append(hours);
const rateQuestion=make('label');rateQuestion.innerHTML='¿Ya tienes una tarifa por hora?<select id="rate-help" data-flow="rateHelp"><option value="">Selecciona una respuesta</option><option value="known">Sí, quiero introducirla</option><option value="suggest">Quiero una orientación según mi experiencia</option></select>';
rateCard.prepend(rateQuestion);
const suggestion=make('div','note');suggestion.id='rate-suggestion';rateQuestion.after(suggestion);
rateCard.querySelector('.rate-picks').remove();
const internalLabel=$('#internal').closest('label');internalLabel.nextElementSibling.remove();internalLabel.remove();
const rateAdvanced=rateCard.querySelector('.advanced');rateAdvanced.remove();
const confirmRate=make('label','check-line');confirmRate.innerHTML='<input id="confirm-rate" type="checkbox" data-flow="confirmedRate"> Confirmo esta tarifa para el encargo';rateCard.append(confirmRate);
const hoursActions=make('div','note');hoursActions.innerHTML='<button class="secondary" id="suggest-hours">Cargar una guía de horas para este servicio</button><p class="hint">Son hipótesis de partida: revisa cada fase según la cantidad, complejidad y revisiones acordadas.</p><label class="check-line"><input id="confirm-hours" type="checkbox" data-flow="hoursConfirmed"> He revisado las horas para este alcance</label>';hours.append(hoursActions);
const tech=panel('technology');tech.innerHTML=`<div class="card"><h2>¿Cómo vas a producir este encargo?</h2><label>¿Vas a utilizar IA?<select id="use-ai" data-flow="ai"><option value="">Selecciona una respuesta</option><option value="no">No, este trabajo no usa IA</option><option value="yes">Sí, usaré IA</option></select></label><div id="ai-questions"><label>¿Quieres asignar parte de alguna suscripción al proyecto?<select id="use-subscriptions" data-flow="subscriptions"><option value="">Selecciona una respuesta</option><option value="no">No · herramientas gratuitas o cuota no asignada</option><option value="yes">Sí · pago una o varias suscripciones</option></select></label><label>¿Habrá consumo que se cobre aparte?<select id="extra-kind" data-flow="extra"><option value="">Selecciona una respuesta</option><option value="none">No · todo está incluido o es gratuito</option><option value="tokens">Sí · tokens de API</option><option value="units">Sí · imágenes, segundos de vídeo o créditos</option><option value="both">Sí · tokens y consumo por unidad</option></select></label><p class="hint">No contamos tokens dentro de una suscripción de chat. Solo añadimos el consumo facturable aparte.</p></div><p class="hint">Si desactivas una rama, conservamos sus respuestas por si vuelves, pero no se incluyen en el cálculo.</p></div>`;
const profit=make('div','card');profit.innerHTML='<h2>¿Necesitas afinar los costes?</h2><label class="check-line"><input type="checkbox" data-flow="extras" id="has-extras"> Añadir gastos directos o una reserva de retrabajo</label><div id="extra-fields"></div><label class="check-line"><input type="checkbox" data-flow="profitability" id="has-profitability"> Calcular mi rentabilidad o fijar un margen</label><div id="profit-fields"></div>';
currency.append(profit);
profit.querySelector('#extra-fields').append($('#direct').closest('label'),$('#reserve').closest('label'));
profit.querySelector('#profit-fields').append(internalLabel,$('#overhead').closest('label'),rules);
const rateForm=rateCard.querySelector('.form-grid');rateForm.id='rate-entry';
$('.wizard-running').innerHTML='<small>El precio aparecerá al completar las respuestas.</small>';
const flowError=make('p','flow-error');flowError.id='flow-error';flowError.setAttribute('role','alert');$('.wizard-controls').before(flowError);
$('#reset').textContent='Empezar de nuevo';
$('#tab-tools .intro-note p').textContent='Selecciona tus planes reales y el porcentaje que corresponde a este proyecto. No hemos elegido suscripciones por ti.';

rateCard.querySelector('.helper').textContent='Una tarifa conjunta para tu trabajo. No sumamos varias tarifas profesionales sobre la misma hora.';
