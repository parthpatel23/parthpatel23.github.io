// Scroll-reveal animations
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// Active nav link on scroll
const links = [...document.querySelectorAll('.nav-links a')];
const cta = document.querySelector('.nav-cta');
const contact = document.querySelector('#contact');
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
const lastSection = sections[sections.length - 1];
const setActive = () => {
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top + window.scrollY <= y) current = s; });
  // Past the last nav section (featured, services, contact): no link is current
  if (current === lastSection && lastSection.getBoundingClientRect().bottom + window.scrollY < y) current = null;
  links.forEach((a) => a.classList.toggle('is-active', document.querySelector(a.getAttribute('href')) === current));
  if (cta && contact) cta.classList.toggle('is-active', contact.getBoundingClientRect().top < window.innerHeight * 0.6);
};
window.addEventListener('scroll', setActive, { passive: true });
setActive();

// Featured: switch between EchoDrop v2 and v1 cards
const stack = document.querySelector('.stack-cards');
if (stack) {
  const cards = [...stack.querySelectorAll('.show')];
  const tabs = [...document.querySelectorAll('.stack-switch [role="tab"]')];
  const linkRows = [...document.querySelectorAll('.show-links[data-for]')];
  const activate = (id) => {
    stack.dataset.active = id;
    cards.forEach((c) => {
      const front = c.dataset.card === id;
      c.classList.toggle('is-front', front);
      c.classList.toggle('is-back', !front);
      c.setAttribute('aria-label', front ? '' : `Show ${c.dataset.card === 'v1' ? 'EchoDrop v1' : 'EchoDrop v2'}`);
      if (front) c.removeAttribute('aria-label');
      c.style.removeProperty('--rx'); c.style.removeProperty('--ry');
    });
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.target === id)));
    linkRows.forEach((r) => { r.hidden = r.dataset.for !== id; });
  };
  cards.forEach((c) => c.addEventListener('click', (e) => {
    if (c.classList.contains('is-back')) { e.preventDefault(); activate(c.dataset.card); }
  }));
  document.querySelectorAll('.stack-switch [data-target], .show-links button[data-target]')
    .forEach((b) => b.addEventListener('click', () => activate(b.dataset.target)));
  tabs.forEach((t, i) => t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); activate(next.dataset.target);
  }));
  activate(stack.dataset.active || 'v2');

  // Subtle 3D tilt on the front card (mouse only, respects reduced motion)
  const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canTilt) {
    cards.forEach((c) => {
      c.addEventListener('mousemove', (e) => {
        if (!c.classList.contains('is-front')) return;
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
        c.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      });
      c.addEventListener('mouseleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
    });
  }
}

// Accordion: keep one item open at a time
document.querySelectorAll('.accordion details').forEach((d, _, all) => {
  d.addEventListener('toggle', () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  });
});

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
