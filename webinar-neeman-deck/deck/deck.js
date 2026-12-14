(() => {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const qs = new URLSearchParams(location.search);
  const notes = document.getElementById('notes'), help = document.getElementById('help');
  const prog = document.createElement('div'); prog.id = 'prog'; document.body.appendChild(prog);
  function fit(){ const s=Math.min(innerWidth/1920, innerHeight/1080); stage.style.transform=`translate(-50%,-50%) scale(${s})`; }
  addEventListener('resize', fit); fit();
  document.querySelectorAll('.draw').forEach(p=>{ try{ p.style.setProperty('--len', Math.ceil(p.getTotalLength())+2); }catch(e){} });
  if (qs.has('clean')) { help.remove(); prog.style.display='none'; }
  setTimeout(()=>help.classList.add('gone'), 6000);
  let cur = -1;
  function go(i){
    i = Math.max(0, Math.min(slides.length-1, i)); if (i===cur) return;
    slides.forEach(s=>s.classList.remove('on'));
    const s = slides[i]; void s.offsetWidth; s.classList.add('on'); cur = i;
    prog.style.width = ((i+1)/slides.length*100)+'%';
    document.getElementById('ntext').textContent = s.dataset.notes || '';
    document.getElementById('nsec').textContent = s.dataset.sec || '';
    document.getElementById('nnum').textContent = (i+1)+' / '+slides.length;
    const p = new URLSearchParams(location.search); p.set('s', i+1); history.replaceState(null,'','?'+p.toString());
  }
  addEventListener('keydown', e=>{
    const k = e.key;
    if (['ArrowLeft','PageDown',' ','Enter'].includes(k)) { e.preventDefault(); go(cur+1); }
    else if (['ArrowRight','PageUp','Backspace'].includes(k)) { e.preventDefault(); go(cur-1); }
    else if (k==='Home') go(0); else if (k==='End') go(slides.length-1);
    else if (k==='n'||k==='N'||k==='מ') notes.hidden = !notes.hidden;
    else if (k==='f'||k==='F'||k==='כ') { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
  });
  stage.addEventListener('click', ()=>go(cur+1));
  let tx=null; addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
  addEventListener('touchend',e=>{ if(tx===null) return; const dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>40) go(cur+(dx>0?1:-1)); tx=null; });
  if (qs.has('notes')) notes.hidden = false;
  go((parseInt(qs.get('s'))||1)-1);
})();
