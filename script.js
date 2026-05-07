// Entrance animations via IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// Animate visitor counter to a suspiciously round number
function animateCounter() {
  const el = document.querySelector('.counter-digits');
  if (!el) return;

  const target = 1337;
  let current = 0;
  const step = Math.ceil(target / 50);

  const tick = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = String(current).padStart(6, '0');
    if (current >= target) clearInterval(tick);
  }, 24);
}

animateCounter();

// Smooth scroll for nav links (respects prefers-reduced-motion)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

// Window control buttons: close collapses, minimize/maximize are cosmetic
document.querySelectorAll('.window-controls').forEach((controls) => {
  const window_ = controls.closest('.window');
  const content = window_.querySelector('.window-content');
  const [minBtn, maxBtn, closeBtn] = controls.querySelectorAll('.ctrl-btn');

  let collapsed = false;

  minBtn.addEventListener('click', () => {
    collapsed = !collapsed;
    content.style.display = collapsed ? 'none' : '';
    minBtn.setAttribute('aria-label', collapsed ? 'Restore' : 'Minimize');
  });

  closeBtn.addEventListener('click', () => {
    window_.style.transition = 'opacity 0.2s, transform 0.2s';
    window_.style.opacity = '0';
    window_.style.transform = 'scale(0.95)';
    setTimeout(() => { window_.style.display = 'none'; }, 200);
  });
});
