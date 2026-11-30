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
const form = document.querySelector('#contact-form');
if (form) {
 const button = document.querySelector('#contact-action');
 const status = document.querySelector('#status');
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true; button.textContent = 'Sending…';
  form.setAttribute('aria-busy','true'); status.textContent = ''; delete status.dataset.state;
  try {
   const response = await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined});
   const result = await response.json();
   if (!response.ok || result.ok === false || result.errors?.length) throw new Error(response.status === 429 ? 'Too many requests. Please wait and try again.' : 'We could not send your enquiry. Please try again or email us directly.');
   form.reset(); status.textContent = 'Thank you. Your enquiry has been submitted.'; status.dataset.state='success';
  } catch(error) {
   status.textContent = error.message === 'Too many requests. Please wait and try again.' ? error.message : 'Unable to confirm submission. Please try again or email mnrostudios@gmail.com.'; status.dataset.state='error';
  } finally {button.disabled=false;button.textContent='Send enquiry';form.removeAttribute('aria-busy');}
 });
}
