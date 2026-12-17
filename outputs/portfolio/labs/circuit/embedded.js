/* Same-origin size bridge; the standalone lab keeps its normal layout. */
(() => {
  'use strict';
  if (parent === window || new URLSearchParams(location.search).get('embed') !== '1') return;
  document.documentElement.dataset.embedded = 'true';
  const root = document.getElementById('ac-circuit-workbench');
  if (!root) return;
  let ready = false, frame = 0, previousHeight = 0;
  function report(force = false) {
    frame = 0;
    if (!ready) return;
    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height < 300 || (!force && height === previousHeight)) return;
    previousHeight = height;
    parent.postMessage({type:force?'ac:circuit-lab:ready':'ac:circuit-lab:resize',height}, location.origin);
  }
  function schedule() { if (ready && !frame) frame = requestAnimationFrame(() => report()); }
  new ResizeObserver(schedule).observe(root);
  window.addEventListener('message', event => {
    if (event.origin === location.origin && event.source === parent && event.data?.type === 'ac:circuit-lab:measure') report(true);
  });
  function initialize() {
    if (root.querySelector('#cw-world')?.width <= 1) return;
    ready = true;
    report(true);
  }
  if (document.readyState === 'complete') initialize();
  else document.addEventListener('DOMContentLoaded', initialize, {once:true});
  document.fonts?.ready.then(schedule).catch(() => {});
  window.addEventListener('pageshow', schedule);
  window.addEventListener('pagehide', () => {cancelAnimationFrame(frame);frame=0;});
})();
