const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const header = document.querySelector('.site-header');

function closeMenu() {
  if (!menuButton || !nav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
  nav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

if (header) {
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 15);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}

document.querySelectorAll('[data-year]').forEach(node => {
  node.textContent = String(new Date().getFullYear());
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealNodes = document.querySelectorAll('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealNodes.forEach(node => node.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 35px 0px' });
  revealNodes.forEach(node => observer.observe(node));
}

const form = document.getElementById('contact-form');
if (form) {
  const requestedInterest = new URLSearchParams(window.location.search).get('interest');
  const interestSelect = form.querySelector('#interest');
  if (requestedInterest && Array.from(interestSelect.options).some(option => option.value === requestedInterest)) {
    interestSelect.value = requestedInterest;
  }
  const feedback = document.getElementById('form-feedback');
  const submit = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    submit.textContent = 'Enviando…';
    feedback.textContent = '';
    feedback.removeAttribute('data-state');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('No se pudo enviar el formulario');
      form.reset();
      feedback.textContent = 'Gracias. Recibimos tu mensaje y te responderemos pronto.';
      feedback.dataset.state = 'success';
    } catch (error) {
      feedback.textContent = 'No pudimos enviar tu mensaje. Escríbenos a info@of1solutions.com o por WhatsApp.';
      feedback.dataset.state = 'error';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Enviar mensaje';
    }
  });
}
