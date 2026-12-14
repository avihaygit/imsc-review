(() => {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const qs = new URLSearchParams(location.search);
  if (qs.has('clean')) document.documentElement.classList.add('clean');
  function fit(){ const s=Math.min(innerWidth/1920, innerHeight/1080); stage.style.transform=`translate(-50%,-50%) scale(${s})`; }
  addEventListener('resize', fit); fit();
  document.querySelectorAll('.draw').forEach(p=>{ try{ p.style.setProperty('--len', Math.ceil(p.getTotalLength())+2); }catch(e){} });
  const dots=document.createElement('div'); dots.id='dots'; document.body.appendChild(dots);
  slides.forEach((_,i)=>{ const d=document.createElement('i'); d.title='שקופית '+(i+1); d.addEventListener('click',e=>{e.stopPropagation(); go(i);}); dots.appendChild(d); });
  let cur=-1;
  function go(i){
    i=Math.max(0,Math.min(slides.length-1,i)); if(i===cur) return;
    slides.forEach(s=>s.classList.remove('on'));
    const s=slides[i]; void s.offsetWidth; s.classList.add('on'); cur=i;
    [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
    history.replaceState(null,'','?s='+(i+1)+(qs.has('clean')?'&clean':''));
    document.dispatchEvent(new CustomEvent('slide',{detail:{i,el:s}}));
  }
  addEventListener('keydown',e=>{
    if(['ArrowLeft','PageDown',' ','Enter'].includes(e.key)){e.preventDefault(); go(cur+1);}
    if(['ArrowRight','PageUp','Backspace'].includes(e.key)){e.preventDefault(); go(cur-1);}
    if(e.key==='Home') go(0); if(e.key==='End') go(slides.length-1);
  });
  addEventListener('click',()=>go(cur+1>=slides.length?0:cur+1));
  let tx=null; addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
  addEventListener('touchend',e=>{ if(tx===null) return; const dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>40) go(cur+(dx>0?1:-1)); tx=null; });
  go((parseInt(qs.get('s'))||1)-1);
})();
