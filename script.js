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
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
const setActive = () => {
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top + window.scrollY <= y) current = s; });
  links.forEach((a) => a.classList.toggle('is-active', document.querySelector(a.getAttribute('href')) === current));
};
window.addEventListener('scroll', setActive, { passive: true });
setActive();

// Accordion: keep one item open at a time
document.querySelectorAll('.accordion details').forEach((d, _, all) => {
  d.addEventListener('toggle', () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  });
});

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
