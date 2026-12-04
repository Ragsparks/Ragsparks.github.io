// Methodology widgets: Coerver pyramid, weekly microcycle and the 90' session ring.
import { getLang, onLangChange, t } from './i18n.js';

const PYRAMID = [
  { es: ['Juego colectivo', 'Llevar todo lo aprendido al juego de equipo: apoyos, combinaciones, desmarques y el tercer hombre. La cima de la pirámide.'],
    en: ['Group play', 'Taking everything into team play: support, combinations, runs and the third man. The top of the pyramid.'] },
  { es: ['Finalización', 'Definir con calma y con las dos piernas: tiro, remate de primeras y llegada al área.'],
    en: ['Finishing', 'Composed finishing with both feet: shooting, first-time finishes and arriving in the box.'] },
  { es: ['Velocidad', 'Velocidad de reacción, de decisión y con balón. Ser rápido pensando antes que corriendo.'],
    en: ['Speed', 'Speed of reaction, of decision and with the ball. Quick in the head before quick in the legs.'] },
  { es: ['1 contra 1', 'Movimientos para desequilibrar al rival y para protegerse de él. Valentía para encarar.'],
    en: ['1v1 moves', 'Moves to unbalance an opponent and to shield the ball. The courage to take players on.'] },
  { es: ['Recepción y pase', 'Primer control orientado, perfil corporal correcto y pase con intención.'],
    en: ['Receiving & passing', 'Directional first touch, the right body shape and passing with purpose.'] },
  { es: ['Dominio del balón', 'Miles de contactos con las dos piernas. La confianza con el balón es la base de todo lo demás.'],
    en: ['Ball mastery', 'Thousands of touches with both feet. Confidence on the ball is the foundation for everything else.'] },
];

// intensity: 0 rest, 1 low, 2 medium, 3 high, 4 match
const WEEK = [
  { d: { es: 'L', en: 'M' }, day: { es: 'Lunes', en: 'Monday' }, i: 0, tag: { es: 'Descanso', en: 'Rest' },
    text: { es: 'Descanso activo y recuperación. Análisis del partido y vídeo individual para quien lo necesite.', en: 'Active rest and recovery. Match analysis and individual video for whoever needs it.' } },
  { d: { es: 'M', en: 'T' }, day: { es: 'Martes', en: 'Tuesday' }, i: 3, tag: { es: 'Fuerza · Duelos', en: 'Strength · Duels' },
    text: { es: 'Tensión: espacios reducidos, duelos 1 contra 1 y rondos de alta intensidad con mucha densidad de acciones.', en: 'Tension: small spaces, 1v1 duels and high-intensity rondos with lots of actions.' } },
  { d: { es: 'X', en: 'W' }, day: { es: 'Miércoles', en: 'Wednesday' }, i: 3, tag: { es: 'Resistencia · Modelo', en: 'Endurance · Game model' },
    text: { es: 'Duración: juego de posición en espacios amplios y trabajo del modelo de juego en situaciones reales.', en: 'Duration: positional games in large spaces and game-model work in real situations.' } },
  { d: { es: 'J', en: 'T' }, day: { es: 'Jueves', en: 'Thursday' }, i: 2, tag: { es: 'Velocidad', en: 'Speed' },
    text: { es: 'Velocidad: transiciones, finalización y acciones cortas a máxima intensidad con descansos completos.', en: 'Speed: transitions, finishing and short maximum-intensity actions with full recovery.' } },
  { d: { es: 'V', en: 'F' }, day: { es: 'Viernes', en: 'Friday' }, i: 1, tag: { es: 'Activación', en: 'Activation' },
    text: { es: 'Activación: estrategia, balón parado y plan de partido. Sesión corta para llegar frescos.', en: 'Activation: set pieces and the match plan. A short session so we arrive fresh.' } },
  { d: { es: 'S', en: 'S' }, day: { es: 'Sábado', en: 'Saturday' }, i: 4, tag: { es: 'Partido', en: 'Match' },
    text: { es: 'Día de partido: competir con nuestra idea y disfrutar de lo trabajado durante la semana.', en: 'Match day: compete with our idea and enjoy what we worked on during the week.' } },
  { d: { es: 'D', en: 'S' }, day: { es: 'Domingo', en: 'Sunday' }, i: 0, tag: { es: 'Descanso', en: 'Rest' },
    text: { es: 'Descanso total. Desconectar también es parte del entrenamiento.', en: 'Full rest. Switching off is part of training too.' } },
];
const LEVELS = { es: ['Descanso', 'Baja', 'Media', 'Alta', 'Partido'], en: ['Rest', 'Low', 'Medium', 'High', 'Match'] };
// Sequential single hue (turquoise) for magnitude; match day is a different category (gold).
const LEVEL_COLOR = ['', '#1f7f78', '#2bb8ae', '#3ddbd0', '#f3c35a'];
const LEVEL_H = [0, 34, 60, 86, 100];

const SESSION = [
  { from: 0, to: 15, es: ['Activación con balón', 'Calentamiento Coerver: dominio del balón y movimientos de 1 contra 1. Muchos contactos desde el primer minuto.'],
    en: ['Ball activation', 'Coerver warm-up: ball mastery and 1v1 moves. Lots of touches from the first minute.'] },
  { from: 15, to: 30, es: ['Rondos y posesión', 'Rondos con reglas que conectan con el contenido del día: perfiles, apoyos y presión tras pérdida.'],
    en: ['Rondos & possession', "Rondos with rules linked to the day's topic: body shape, support and counter-pressing."] },
  { from: 30, to: 60, es: ['Tarea principal', 'El contenido de la semana en situación de juego: salida de balón, ataque posicional, transiciones…'],
    en: ['Main exercise', "The week's topic in a game situation: build-up, positional attack, transitions…"] },
  { from: 60, to: 80, es: ['Juego real', 'Partido condicionado para que el jugador tome decisiones con lo trabajado. Aquí se comprueba si se ha aprendido.'],
    en: ['Game', "A conditioned match so players make decisions with what we've practised. This is where we check the learning."] },
  { from: 80, to: 90, es: ['Vuelta a la calma', 'Estiramientos, feedback del grupo y una pregunta para pensar hasta el próximo día.'],
    en: ['Cool-down', 'Stretching, group feedback and one question to think about until next session.'] },
];

export function initMethod({ reduceMotion }) {
  const io = (node, cb) => {
    if (!node) return;
    if (reduceMotion || !('IntersectionObserver' in window)) { cb(); return; }
    const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) { cb(); o.disconnect(); } }, { threshold: 0.35 });
    o.observe(node);
  };

  // ---------- Pyramid ----------
  const pyr = document.getElementById('pyramid');
  const pyrDetail = document.getElementById('pyramidDetail');
  let pyrIndex = PYRAMID.length - 1;
  const renderPyramid = () => {
    const lang = getLang();
    pyr.replaceChildren();
    PYRAMID.forEach((lvl, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pyr-btn';
      b.textContent = lvl[lang][0];
      b.setAttribute('aria-pressed', String(i === pyrIndex));
      b.addEventListener('click', () => { pyrIndex = i; renderPyramid(); });
      b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { pyrIndex = i; syncPyr(); } });
      li.appendChild(b);
      pyr.appendChild(li);
    });
    syncPyr();
  };
  const syncPyr = () => {
    const lang = getLang();
    [...pyr.querySelectorAll('.pyr-btn')].forEach((b, i) => b.setAttribute('aria-pressed', String(i === pyrIndex)));
    const lvl = PYRAMID[pyrIndex][lang];
    pyrDetail.innerHTML = `<span class="pd__lvl">${t('level')} ${PYRAMID.length - pyrIndex} / ${PYRAMID.length}</span><h4>${lvl[0]}</h4><p>${lvl[1]}</p>`;
  };

  // ---------- Week ----------
  const week = document.getElementById('week');
  const weekDetail = document.getElementById('weekDetail');
  let dayIndex = 1;
  const renderWeek = () => {
    const lang = getLang();
    week.replaceChildren();
    WEEK.forEach((day, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'day-btn';
      b.setAttribute('aria-pressed', String(i === dayIndex));
      b.setAttribute('aria-label', `${day.day[lang]}: ${LEVELS[lang][day.i]}`);
      const bar = day.i === 0
        ? '<span class="day__bar day__bar--rest"></span>'
        : `<span class="day__bar" style="--h:${LEVEL_H[day.i]}%;--c:${LEVEL_COLOR[day.i]};--d:${i}"></span>`;
      b.innerHTML = `<span class="day__track" aria-hidden="true">${bar}</span><span class="day__d" aria-hidden="true">${day.d[lang]}</span><span class="day__lvl" aria-hidden="true">${LEVELS[lang][day.i]}</span>`;
      b.addEventListener('click', () => { dayIndex = i; syncWeek(); });
      b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { dayIndex = i; syncWeek(); } });
      li.appendChild(b);
      week.appendChild(li);
    });
    syncWeek();
  };
  const syncWeek = () => {
    const lang = getLang();
    [...week.querySelectorAll('.day-btn')].forEach((b, i) => b.setAttribute('aria-pressed', String(i === dayIndex)));
    const d = WEEK[dayIndex];
    weekDetail.innerHTML = `<div class="wd__top"><span class="wd__day">${d.day[lang]}</span><span class="wd__tag">${d.tag[lang]} · ${LEVELS[lang][d.i]}</span></div><p>${d.text[lang]}</p>`;
  };
  io(week, () => week.classList.add('is-in'));

  // ---------- Session ring ----------
  const ring = document.getElementById('sessionRing');
  const list = document.getElementById('sessionList');
  const sessionWrap = ring?.closest('.session');
  let sesIndex = 2;
  const R = 74, C = 2 * Math.PI * R, GAP = 2.6; // px gap in the surface colour between segments
  const renderRing = () => {
    const lang = getLang();
    ring.replaceChildren();
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); ring.appendChild(e); return e; };
    mk('circle', { class: 'ring-track', cx: 100, cy: 100, r: R });
    SESSION.forEach((s, i) => {
      const len = ((s.to - s.from) / 90) * C - GAP;
      const off = -((s.from / 90) * C);
      const seg = mk('circle', {
        class: `ring-seg${i === sesIndex ? ' is-active' : ''}`, cx: 100, cy: 100, r: R,
        'stroke-dasharray': `${len} ${C - len}`, 'stroke-dashoffset': off, transform: 'rotate(-90 100 100)',
      });
      seg.style.setProperty('--len', `${off + len}`);
      seg.style.setProperty('--d', i);
      seg.addEventListener('click', () => { sesIndex = i; syncSession(); });
      seg.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { sesIndex = i; syncSession(); } });
    });
    for (const m of [0, 15, 30, 45, 60, 75]) {
      const a = (m / 90) * 2 * Math.PI - Math.PI / 2;
      const r1 = R + 13, r2 = R + 17, rl = R + 25;
      mk('line', { class: 'ring-tick', x1: 100 + Math.cos(a) * r1, y1: 100 + Math.sin(a) * r1, x2: 100 + Math.cos(a) * r2, y2: 100 + Math.sin(a) * r2 });
      const tx = mk('text', { class: 'ring-tick-label', x: 100 + Math.cos(a) * rl, y: 100 + Math.sin(a) * rl });
      tx.textContent = `${m}'`;
    }
    const big = mk('text', { class: 'ring-center-big', x: 100, y: 104 }); big.textContent = "90'";
    const small = mk('text', { class: 'ring-center-small', x: 100, y: 122, id: 'ringSmall' });
    small.textContent = '';

    list.replaceChildren();
    SESSION.forEach((s, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ses-btn';
      b.setAttribute('aria-pressed', String(i === sesIndex));
      b.innerHTML = `<span class="ses__min">${s.from}'–${s.to}'</span><span class="ses__t">${s[lang][0]}</span><span class="ses__d">${s[lang][1]}</span>`;
      b.addEventListener('click', () => { sesIndex = i; syncSession(); });
      b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { sesIndex = i; syncSession(); } });
      li.appendChild(b);
      list.appendChild(li);
    });
    syncSession();
  };
  const syncSession = () => {
    ring.querySelectorAll('.ring-seg').forEach((s, i) => s.classList.toggle('is-active', i === sesIndex));
    list.querySelectorAll('.ses-btn').forEach((b, i) => b.setAttribute('aria-pressed', String(i === sesIndex)));
    const s = SESSION[sesIndex];
    const small = ring.querySelector('#ringSmall');
    if (small) small.textContent = `${s.to - s.from} ${t('min')}`;
  };
  io(sessionWrap, () => sessionWrap.classList.add('is-in'));

  const renderAll = () => { if (pyr) renderPyramid(); if (week) renderWeek(); if (ring) renderRing(); };
  renderAll();
  onLangChange(renderAll);
}
