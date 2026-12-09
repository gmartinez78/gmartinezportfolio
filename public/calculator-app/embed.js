// Only communicate with the same-origin portfolio wrapper.
if (window.parent !== window) {
  const send = () => window.parent.postMessage({type:'greddys-calculator-height',height:Math.ceil(document.body.getBoundingClientRect().height)}, window.location.origin);
  new ResizeObserver(send).observe(document.body);
  window.addEventListener('load', send);
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && (button.dataset.tab || ['print','back-to-edit','wizard-next','wizard-prev'].includes(button.id))) {
      requestAnimationFrame(() => { send(); window.parent.postMessage({type:'greddys-calculator-top'}, window.location.origin); });
    }
  });
  send();
}
