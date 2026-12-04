import { initI18n } from './i18n.js';
import { initBall } from './ball.js';
import { initBoard } from './board.js';
import { initMethod } from './method.js';
import { initContact } from './contact.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const safe = (name, fn) => {
  try { fn(); } catch (err) { console.error(`[${name}]`, err); }
};

safe('i18n', initI18n);
safe('ball', () => initBall({ reduceMotion }));
safe('board', () => initBoard({ reduceMotion }));
safe('method', () => initMethod({ reduceMotion }));
safe('contact', initContact);

// ---------- Nav: background on scroll + active section ----------
safe('nav', () => {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = [...document.querySelectorAll('.nav__links a')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-active'));
      map.get(en.target.id)?.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  const hero = document.getElementById('inicio');
  if (hero) new IntersectionObserver(([en]) => { if (en.isIntersecting) links.forEach((a) => a.classList.remove('is-active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
});

// ---------- Scroll progress fallback (browsers without scroll-driven animations) ----------
safe('progress', () => {
  const bar = document.querySelector('.progress');
  if (CSS.supports('animation-timeline', 'scroll()')) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar.style.setProperty('--p', p.toFixed(4));
    bar.classList.toggle('is-on', p > 0.01);
    ticking = false;
  };
  update();
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
});

// ---------- Count-up numbers in the scoreboard ----------
safe('counters', () => {
  const nums = [...document.querySelectorAll('.count')];
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  nums.forEach((n) => (n.textContent = '0'));
  const run = (n) => {
    const to = +n.dataset.to;
    const dur = 900 + to * 120;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      n.textContent = String(Math.round(e * to));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      run(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
});

// ---------- Floating contact button on mobile ----------
safe('fab', () => {
  const fab = document.getElementById('fab');
  const hero = document.getElementById('inicio');
  const contact = document.getElementById('contacto');
  if (!fab || !hero || !contact) return;
  let heroVisible = true, contactVisible = false;
  const sync = () => fab.classList.toggle('is-visible', !heroVisible && !contactVisible);
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
  new IntersectionObserver(([en]) => { contactVisible = en.isIntersecting; sync(); }, { threshold: 0.1 }).observe(contact);
});
