(() => {
  let stop = () => {};
  let played = false;
  function setup() {
    stop();
    const hero = document.querySelector('.castorice-hero');
    if (!hero) return;
    const path = hero.querySelector('.butterfly-curve');
    const glow = hero.querySelector('.motion-glow');
    const core = hero.querySelector('.motion-core');
    if (!path || !glow || !core) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, start = performance.now(), first = !played;
    played = true;
    hero.classList.toggle('motion-entrance', first && !media.matches);
    const length = path.getTotalLength();
    function tick(now) {
      if (!hero.isConnected || media.matches) { path.style.strokeDashoffset = '0'; glow.setAttribute('visibility','hidden'); core.setAttribute('visibility','hidden'); return; }
      const elapsed = (now-start)/1000;
      const progress = first && elapsed < 6.1 ? Math.max(0, Math.min(1,(elapsed-.6)/5.5)) : 1;
      path.style.strokeDashoffset = String(1500*(1-progress));
      if (!first || elapsed >= .6) {
        const distance = progress < 1 ? progress*length : ((elapsed-(first?6.1:0))%60)/60*length;
        const point = path.getPointAtLength(distance);
        for (const dot of [glow,core]) { dot.setAttribute('cx',point.x); dot.setAttribute('cy',point.y); dot.setAttribute('visibility','visible'); }
      }
      frame=requestAnimationFrame(tick);
    }
    const change=()=>{cancelAnimationFrame(frame); if(media.matches){path.style.strokeDashoffset='0'; glow.setAttribute('visibility','hidden'); core.setAttribute('visibility','hidden');}else{first=false; start=performance.now(); frame=requestAnimationFrame(tick);}};
    media.addEventListener('change',change); frame=requestAnimationFrame(tick);
    stop=()=>{cancelAnimationFrame(frame); media.removeEventListener('change',change);};
  }
  document.addEventListener('nav',setup);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup,{once:true}); else setup();
})();
