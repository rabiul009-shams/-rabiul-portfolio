/* RABIUL / EXPERIMENTAL EDITION. Independent, accessible enhancement. */
(() => {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const body = doc.body;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
  const progress = doc.querySelector('.exp-progress');
  const motionButton = doc.querySelector('#exp-motion-toggle');
  const key = 'rabiul-exp-motion';
  let enabled = !reduced.matches;
  try { const saved = localStorage.getItem(key); if (saved === 'off') enabled = false; else if (saved === 'on' && !reduced.matches) enabled = true; } catch (_) {}
  const motionEnabled = () => enabled && !reduced.matches;
  function setMotion(next) {
    enabled = Boolean(next) && !reduced.matches;
    body.classList.toggle('exp-motion-off', !enabled);
    if (motionButton) {
      motionButton.setAttribute('aria-pressed', String(enabled));
      motionButton.textContent = enabled ? 'MOTION ON' : 'MOTION OFF';
      motionButton.title = enabled ? 'Turn animated effects off' : 'Turn animated effects on';
    }
    doc.querySelectorAll('.exp-reveal').forEach(node => node.classList.toggle('exp-visible', !enabled));
  }
  setMotion(enabled);
  motionButton?.addEventListener('click', () => {
    setMotion(!enabled);
    try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch (_) {}
  });
  reduced.addEventListener?.('change', () => setMotion(!reduced.matches && enabled));
  let scheduled = false;
  function updateProgress() {
    const max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const fraction = Math.min(1, Math.max(0, window.scrollY / max));
    if (progress) progress.style.transform = `scaleX(${fraction})`;
    scheduled = false;
  }
  window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); } }, { passive:true });
  window.addEventListener('resize', updateProgress, { passive:true });
  updateProgress();
  // Reveal only after observer is attached. Fallback is always visible.
  const reveals = [...doc.querySelectorAll('.section .section-content, .section .section-layout, .software-heading, .software-toolbar, .software-card, .project-card, .exp-step, .exp-process-head, .contact-grid')];
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('exp-visible'); observer.unobserve(entry.target);
    }
  }, { rootMargin:'0px 0px 35px 0px',threshold:0.07 }) : null;
  if (observer) for (const [index,node] of reveals.entries()) {
    node.classList.add('exp-reveal');
    node.style.transitionDelay = `${Math.min(160, index % 4 * 48)}ms`;
    observer.observe(node);
  }
  let pointerX=-100,pointerY=-100,cursorFrame=0;
  const cursor = doc.querySelector('.exp-cursor');
  const hero = doc.querySelector('.hero');
  if (fine.matches && cursor) {
    doc.addEventListener('pointermove',e => {
      if(e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointerX=e.clientX;pointerY=e.clientY;
      cursor.classList.add('is-visible');
      if(cursorFrame)return;
      cursorFrame=requestAnimationFrame(() => { cursor.style.transform=`translate3d(${pointerX - cursor.offsetWidth/2}px,${pointerY - cursor.offsetHeight/2}px,0)`;cursorFrame=0;});
    }, {passive:true});
    doc.addEventListener('pointerover', e => cursor.classList.toggle('is-hover', !!e.target.closest('a,button,.software-card,.project-card')));
    doc.addEventListener('pointerout',e => { if(e.relatedTarget===null)cursor.classList.remove('is-visible'); });
  }
  const stage = doc.querySelector('.portrait-stage');
  hero?.addEventListener('pointermove',e => {
    if(!motionEnabled() || !fine.matches)return;
    const r=hero.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width;
    const y=(e.clientY-r.top)/r.height;
    hero.style.setProperty('--mx',`${(x*100).toFixed(2)}%`);
    hero.style.setProperty('--my',`${(y*100).toFixed(2)}%`);
    if(stage){stage.style.setProperty('--pointer-x',((x-.5)*18).toFixed(1));stage.style.setProperty('--pointer-y',((y-.5)*-12).toFixed(1));}
  },{passive:true});
  hero?.addEventListener('pointerleave',() => { if(stage){stage.style.setProperty('--pointer-x',0);stage.style.setProperty('--pointer-y',0);} });
  for(const card of doc.querySelectorAll('.software-card')) {
    card.addEventListener('pointermove',e => {
      if(!motionEnabled() || !fine.matches)return;
      const b=card.getBoundingClientRect();
      card.style.setProperty('--card-x',`${e.clientX-b.left}px`);
      card.style.setProperty('--card-y',`${e.clientY-b.top}px`);
    },{passive:true});
  }
  for (const el of doc.querySelectorAll('.primary-btn')) {
    el.addEventListener('pointermove',e => {
      if(!motionEnabled()||!fine.matches)return;
      const r=el.getBoundingClientRect();
      el.style.translate=`${((e.clientX-r.left)/r.width-.5)*8}px ${((e.clientY-r.top)/r.height-.5)*5}px`;
    }, {passive:true});
    el.addEventListener('pointerleave',()=>{el.style.translate='';});
    el.addEventListener('blur',()=>{el.style.translate='';});
  }
  const links=[...doc.querySelectorAll('.nav a[href^="#"]')];
  const headings=links.map(a=>[a,doc.getElementById(a.getAttribute('href').slice(1))]).filter(x=>x[1]);
  if('IntersectionObserver' in window){const activeObserver=new IntersectionObserver(entries=>{
    const current=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(current)for(const [link,section] of headings)link.setAttribute('aria-current',String(section===current.target));
  },{rootMargin:'-24% 0px -55% 0px',threshold:0});headings.forEach(x=>activeObserver.observe(x[1]));}
  // Dynamic project cards are rendered by the existing content script; no fake project data created here.
})();