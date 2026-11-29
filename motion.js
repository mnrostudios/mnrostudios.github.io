// Public studio contact address. Mailto fallback until a form endpoint is configured.
const contactEmail = 'mnrostudios@gmail.com';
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
  const status = document.querySelector('#status');
  document.querySelector("#contact-action").type = "submit";
  if (contactEmail) {
    document.querySelector('#contact-action').textContent = 'Open email draft';
    document.querySelector('#contact-note').textContent = 'Opens your email app with your enquiry. You will need to send it yourself.';
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(form);
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    if (contactEmail) { location.href = `mailto:${contactEmail}?subject=${encodeURIComponent('MONRO — Project enquiry')}&body=${encodeURIComponent(body)}`; status.textContent = 'Email draft requested. Please send it from your email app.'; return; }
    try { await navigator.clipboard.writeText(body); status.textContent = 'Enquiry copied. No message has been sent.'; }
    catch { status.textContent = 'Copy unavailable. Please copy your details manually.'; }
  });
}
