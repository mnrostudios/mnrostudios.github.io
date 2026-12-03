const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  let pending = false;
  const update = () => { document.documentElement.style.setProperty('--shift', `${Math.min(scrollY, 900) * .16}px`); pending = false; };
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, {passive:true});
}
if (!reduced.matches && matchMedia('(pointer:fine)').matches) {
 const hero = document.querySelector('.hero');
 if (hero) { hero.addEventListener('pointermove', e => { const b=hero.getBoundingClientRect(); hero.style.setProperty('--art-x', ((e.clientX-b.left)/b.width-.5)*24+'px'); hero.style.setProperty('--art-y', ((e.clientY-b.top)/b.height-.5)*24+'px'); }); hero.addEventListener('pointerleave',()=>{hero.style.removeProperty('--art-x');hero.style.removeProperty('--art-y');}); }
}
const spanish = document.documentElement.lang.toLowerCase().startsWith('es');
const messages = spanish ? {sending:'Enviando…',send:'Enviar consulta',success:'Gracias. Hemos recibido tu consulta.',rate:'Demasiadas solicitudes. Espera un momento y vuelve a intentarlo.',failure:'No hemos podido confirmar el envío. Inténtalo de nuevo o escríbenos a mnrostudios@gmail.com.'} : {sending:'Sending…',send:'Send enquiry',success:'Thank you. Your enquiry has been submitted.',rate:'Too many requests. Please wait and try again.',failure:'Unable to confirm submission. Please try again or email mnrostudios@gmail.com.'};
const form = document.querySelector('#contact-form');
if (form) {
 const button = document.querySelector('#contact-action');
 const status = document.querySelector('#status');
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true; button.textContent = messages.sending;
  form.setAttribute('aria-busy','true'); status.textContent = ''; delete status.dataset.state;
  try {
   const response = await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(20000) : undefined});
   const result = await response.json();
   if (!response.ok || result.ok === false || result.errors?.length) throw new Error(response.status === 429 ? messages.rate : messages.failure);
   form.reset(); status.textContent = messages.success; status.dataset.state='success';
  } catch(error) {
   status.textContent = error.message === messages.rate ? messages.rate : messages.failure; status.dataset.state='error';
  } finally {button.disabled=false;button.textContent=messages.send;form.removeAttribute('aria-busy');}
 });
}

// Activate new artwork only after a successful asset load.
const chromeHero = document.querySelector('#main > .hero');
if (chromeHero) {
  const chromeArt = new Image();
  chromeArt.onload = () => chromeHero.classList.add('chrome-ready');
  chromeArt.src = '/assets/mnro-hero.webp';
}
