// Contact actions: WhatsApp, email, share and the on-page QR code.
import { onLangChange, t } from './i18n.js';

// Assembled at runtime so the raw number and address are not sitting in the HTML for scrapers.
const PHONE = ['34', '600', '300', '475'].join('');
const MAIL = ['angelotupcikrau', 'gmail.com'].join('@');

function pageUrl() {
  const u = new URL(location.href);
  u.hash = '';
  u.searchParams.delete('lang');
  return u.toString();
}

export function initContact() {
  const wa = document.getElementById('waLink');
  const mail = document.getElementById('mailLink');
  const shareBtn = document.getElementById('shareBtn');
  const toast = document.getElementById('shareToast');

  const setLinks = () => {
    if (wa) wa.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(t('wa'))}`;
    if (mail) mail.href = `mailto:${MAIL}?subject=${encodeURIComponent(t('mailSubject'))}`;
  };
  setLinks();
  onLangChange(setLinks);

  let toastTimer = 0;
  const say = (msg) => {
    toast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.textContent = ''), 4000);
  };
  shareBtn?.addEventListener('click', async () => {
    const data = { title: document.title, text: t('shareText'), url: pageUrl() };
    if (navigator.share) {
      try { await navigator.share(data); return; } catch (err) { if (err && err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(data.url); say(t('copied')); }
    catch { say(t('copyFail')); }
  });

  // QR code: generated from the live URL, so it stays correct on any domain.
  const box = document.getElementById('qrCode');
  if (!box) return;
  const build = () => {
    if (typeof window.qrcode !== 'function') return;
    const qr = window.qrcode(0, 'H');
    qr.addData(pageUrl());
    qr.make();
    const n = qr.getModuleCount();
    const cell = 10, size = n * cell;
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) d += `M${c * cell} ${r * cell}h${cell}v${cell}h-${cell}z`;
    }
    const logo = size * 0.22, lx = (size - logo) / 2;
    box.innerHTML = `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="QR">
      <path d="${d}" fill="#06111f"/>
      <rect x="${lx - cell * 0.6}" y="${lx - cell * 0.6}" width="${logo + cell * 1.2}" height="${logo + cell * 1.2}" rx="${cell * 1.6}" fill="#fff"/>
      <rect x="${lx}" y="${lx}" width="${logo}" height="${logo}" rx="${cell * 1.2}" fill="#06111f"/>
      <g transform="translate(${lx + logo * 0.14} ${lx + logo * 0.2}) scale(${(logo * 0.72) / 40})" fill="none" stroke-width="3.6" stroke-linecap="square" shape-rendering="geometricPrecision">
        <path d="M3 28 L11.5 4 L20 28 L20 4 L27 17 L34 4 L34 28" stroke="#fff"/>
        <path d="M7.4 18.5 H15.6" stroke="#3ddbd0"/>
      </g>
    </svg>`;
  };
  const load = () => {
    if (window.qrcode) { build(); return; }
    const s = document.createElement('script');
    s.src = 'assets/vendor/qrcode.js';
    s.async = true;
    s.onload = build;
    document.head.appendChild(s);
  };
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '400px' });
    o.observe(box);
  } else load();
}
