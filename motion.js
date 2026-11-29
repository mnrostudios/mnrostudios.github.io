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
const form = document.querySelector('#contact-form');
if (form) {
 const button = document.querySelector('#contact-action');
 const status = document.querySelector('#status');
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true; button.textContent = 'Sending…';
  form.setAttribute('aria-busy','true'); status.textContent = '';
  try {
   const response = await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
   const result = await response.json();
   if (!response.ok || result.ok === false || result.errors?.length) throw new Error(response.status === 429 ? 'Too many requests. Please wait and try again.' : 'We could not send your enquiry. Please try again or email us directly.');
   form.reset(); status.textContent = 'Thank you. Your enquiry has been submitted.'; status.dataset.state='success';
  } catch(error) {
   status.textContent = error.message === 'Too many requests. Please wait and try again.' ? error.message : 'Unable to confirm submission. Please try again or email mnrostudios@gmail.com.'; status.dataset.state='error';
  } finally {button.disabled=false;button.textContent='Send enquiry';form.removeAttribute('aria-busy');}
 });
}
