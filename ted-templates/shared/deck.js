/* Template deck engine: 1920x1080 stage, steps, counters, drawn lines, dot grids, bars, butterfly logo.
   Keys: → / space / PageDown next, ← back, F full screen, Home / End. ?static shows every slide in its final state. */
(() => {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const params = new URLSearchParams(location.search);
  const STATIC = params.has('static');
  if (STATIC) document.documentElement.classList.add('static');

  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  }
  addEventListener('resize', fit); fit();

  /* butterfly: every .bfly gets two wings cut from the same picture, so it can flap */
  document.querySelectorAll('.bfly').forEach(b => {
    const src = b.dataset.src;
    b.innerHTML = `<i class="w l"><img src="${src}" alt=""></i><i class="w r"><img src="${src}" alt=""></i>`;
  });

  /* HUD: corner logo, section label, slide count, progress line */
  const hud = document.getElementById('hud');
  const logoSrc = document.body.dataset.logo;
  hud.innerHTML = `<div class="mark bfly" data-src="${logoSrc}"></div><div class="sec"></div><div class="count"></div><div class="bar"><i></i></div>`;
  const mark = hud.querySelector('.mark');
  mark.innerHTML = `<i class="w l"><img src="${logoSrc}" alt=""></i><i class="w r"><img src="${logoSrc}" alt=""></i>`;

  /* dot grids: data-n dots, data-lit of them lit */
  document.querySelectorAll('.dots').forEach(g => {
    const n = +g.dataset.n || 100, lit = +g.dataset.lit || 0;
    let h = '';
    for (let i = 0; i < n; i++) h += `<i class="${i < lit ? 'lit' : ''}" style="--i:${i}"></i>`;
    g.innerHTML = h;
  });
  /* bars: data-v="40" as a share of the tallest */
  document.querySelectorAll('.bars').forEach(g => {
    const bars = [...g.querySelectorAll('.b')];
    const max = Math.max(...bars.map(b => +b.dataset.v));
    bars.forEach((b, i) => { b.style.setProperty('--h', (+b.dataset.v / max * 100).toFixed(1) + '%'); b.style.setProperty('--i', i); });
  });
  document.querySelectorAll('.draw').forEach(p => {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2); } catch (e) {}
  });

  let cur = -1, step = 0;
  const maxStep = s => Math.max(0, ...[...s.querySelectorAll('[data-step]')].map(e => +e.dataset.step));
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function runCounters(scope) {
    scope.querySelectorAll('.count-up').forEach(el => {
      const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      const dur = +(el.dataset.dur || 1800), delay = +(el.dataset.d || 0);
      const fmt = v => (el.dataset.pre || '') + Number(v.toFixed(dec)).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (el.dataset.suf || '');
      if (STATIC) { el.textContent = fmt(to); return; }
      el.textContent = fmt(0);
      later(() => {
        const t0 = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
          el.textContent = fmt(to * e);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, delay);
    });
  }

  function show(n, atEnd) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    timers.splice(0).forEach(clearTimeout);
    if (slides[cur] && cur !== n) slides[cur].classList.remove('active');
    cur = n;
    const s = slides[n];
    step = atEnd || STATIC ? maxStep(s) : 0;
    s.querySelectorAll('[data-step]').forEach(e => e.classList.toggle('on', +e.dataset.step <= step));
    s.classList.remove('active'); void s.offsetWidth; s.classList.add('active');
    hud.querySelector('.sec').textContent = s.dataset.sec || '';
    hud.querySelector('.count').innerHTML = '<b>' + String(n + 1).padStart(2, '0') + '</b> / ' + String(slides.length).padStart(2, '0');
    hud.querySelector('.bar i').style.width = ((n + 1) / slides.length * 100) + '%';
    stage.classList.toggle('bare', s.hasAttribute('data-bare'));
    stage.dataset.tone = s.dataset.tone || '';
    stage.dataset.kind = [...s.classList].find(c => c.startsWith('s-')) || '';
    mark.classList.remove('flap'); void mark.offsetWidth; mark.classList.add('flap');
    runCounters(s);
    if (location.hash !== '#' + (n + 1)) history.replaceState(null, '', location.pathname + location.search + '#' + (n + 1));
  }
  function next() {
    const s = slides[cur];
    if (step < maxStep(s)) { step++; s.querySelectorAll(`[data-step="${step}"]`).forEach(e => { e.classList.add('on'); runCounters(e); }); }
    else if (cur < slides.length - 1) show(cur + 1);
  }
  function prev() { if (cur > 0) show(cur - 1, true); }
  window.deck = { show, next, prev, get index() { return cur; }, slides };

  addEventListener('keydown', e => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'n'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'p'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  });
  let tx = null;
  addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next() : prev()); else next();
  });
  addEventListener('click', e => { if (e.target.closest('a,button')) return; if (!('ontouchstart' in window)) next(); });
  addEventListener('contextmenu', e => { e.preventDefault(); prev(); });
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (Number.isFinite(n) && n - 1 !== cur) show(n - 1); });
  const h = parseInt((location.hash || '').replace('#', ''), 10);
  show(Number.isFinite(h) ? h - 1 : 0);
  document.fonts && document.fonts.ready.then(fit);
})();
