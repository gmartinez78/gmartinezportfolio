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
