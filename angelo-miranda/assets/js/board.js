// Interactive tactics board: 1-4-3-3 across five phases of play.
// Pitch coordinates: x 0..105 (own goal -> opponent goal), y 0..68 (team's left -> right).

import { getLang, onLangChange, t } from './i18n.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 105, H = 68;
const PHASE_MS = 7500;

const PHASES = [
  {
    id: 'build',
    name: { es: 'Salida de balón', en: 'Build-up' },
    moment: { es: 'Organización ofensiva', en: 'Attacking organisation' },
    desc: {
      es: 'Salimos jugando desde el portero. El pivote se incrusta entre los centrales y formamos una línea de tres que nos da superioridad ante la primera presión rival.',
      en: 'We play out from the goalkeeper. The holding midfielder drops between the centre-backs to form a back three that outnumbers the first line of pressure.',
    },
    principles: {
      es: ['Superioridad numérica en la primera línea: el portero es uno más', 'Atraer la presión para liberar al hombre libre entre líneas', 'Laterales altos y abiertos: el campo se hace grande'],
      en: ['Numerical superiority in the first line: the keeper is one more player', 'Draw the press to free the spare man between the lines', 'Full-backs high and wide: make the pitch big'],
    },
    key: { es: 'Atraer para progresar', en: 'Attract to progress' },
    team: { 1: [5, 34], 4: [15, 52], 5: [15, 16], 6: [13, 34], 2: [35, 63], 3: [35, 5], 8: [30, 44], 10: [30, 24], 7: [53, 64], 11: [53, 4], 9: [56, 34] },
    opp: [[100, 34], [62, 56], [60, 41], [60, 27], [62, 12], [39, 46], [41, 34], [39, 22], [24, 50], [22, 34], [24, 18]],
    ball: [6.8, 34], owner: 1,
    arrows: [
      { k: 'pass', a: [6.8, 34], b: [14, 49.5], c: 0.18 },
      { k: 'pass', a: [16.5, 52], b: [28.5, 44.5], c: -0.15 },
      { k: 'run', a: [35, 63], b: [46, 64], c: 0 },
      { k: 'run', a: [30, 24], b: [27, 28], c: 0.2 },
    ],
    zones: [{ type: 'rect', x: 8, y: 12, w: 13, h: 44, label: { es: '+1 en salida', en: '+1 in build-up' } }],
    shapes: [[5, 6, 4]],
  },
  {
    id: 'attack',
    name: { es: 'Ataque posicional', en: 'Positional attack' },
    moment: { es: 'Organización ofensiva', en: 'Attacking organisation' },
    desc: {
      es: 'Ocupamos los cinco carriles para fijar a su última línea. Los laterales se meten por dentro para proteger la pérdida y los interiores reciben entre líneas.',
      en: 'We occupy all five lanes to pin their back line. The full-backs tuck inside to protect against turnovers and the number 8s receive between the lines.',
    },
    principles: {
      es: ['Amplitud máxima con los extremos y profundidad con el 9', 'Interiores en los carriles interiores, entre líneas', 'Tercer hombre: llegar al espacio libre con un pase de apoyo'],
      en: ['Maximum width from the wingers, depth from the 9', 'The 8s in the half-spaces, between the lines', 'Third man: reach free space via a lay-off pass'],
    },
    key: { es: 'Ocupar bien para atacar mejor', en: 'Occupy well, attack better' },
    team: { 1: [22, 34], 4: [42, 48], 5: [42, 20], 6: [53, 34], 2: [57, 46], 3: [57, 22], 8: [77, 47], 10: [77, 21], 7: [85, 64], 11: [85, 4], 9: [89, 34] },
    opp: [[102, 34], [91, 57], [93, 42], [93, 26], [91, 11], [73, 55], [71, 40], [71, 28], [73, 13], [61, 40], [61, 27]],
    ball: [58.6, 46], owner: 2,
    arrows: [
      { k: 'pass', a: [58.6, 46], b: [75.4, 47], c: 0.12 },
      { k: 'pass', a: [78.5, 47.5], b: [95, 57], c: -0.12 },
      { k: 'run', a: [85, 64], b: [96, 57.5], c: 0.25 },
      { k: 'run', a: [89, 34], b: [97, 40], c: -0.2 },
    ],
    zones: [
      { type: 'rect', x: 52, y: 13.84, w: 53, h: 11, label: { es: 'Carril interior', en: 'Half-space' } },
      { type: 'rect', x: 52, y: 43.16, w: 53, h: 11 },
    ],
    shapes: [[11, 10, 9, 8, 7], [3, 6, 2]],
  },
  {
    id: 'counterpress',
    name: { es: 'Presión tras pérdida', en: 'Counter-pressing' },
    moment: { es: 'Transición defensiva', en: 'Defensive transition' },
    desc: {
      es: 'La mejor ocasión para recuperar es justo después de perder. Los más cercanos presionan al poseedor durante los primeros segundos y el resto cierra las líneas de pase.',
      en: 'The best chance to win the ball back is right after losing it. The nearest players press the ball carrier in the first seconds while the rest close the passing lanes.',
    },
    principles: {
      es: ['Regla de los 5 segundos: reacción inmediata', 'Cerca del balón, presión agresiva; lejos, cerrar líneas de pase', 'Si no recuperamos: repliegue rápido y ordenado'],
      en: ['Five-second rule: react immediately', 'Close to the ball, press aggressively; far from it, block passing lanes', 'If we can\'t win it back: drop quickly and in shape'],
    },
    key: { es: '5 segundos', en: '5 seconds' },
    team: { 1: [26, 34], 4: [52, 45], 5: [52, 23], 6: [69, 39], 2: [70, 53], 3: [60, 23], 8: [76, 47], 10: [73, 29], 7: [84, 57], 11: [81, 12], 9: [85, 42] },
    opp: [[102, 34], [80.5, 51], [89, 62], [91, 41], [73, 61], [74, 41], [95, 26], [93, 12], [65, 31], [59, 55], [63, 11]],
    ball: [80.5, 49.2], owner: 0,
    arrows: [
      { k: 'run', a: [76, 47], b: [78.6, 49.2], c: 0 },
      { k: 'run', a: [84, 57], b: [82.2, 52.8], c: 0 },
      { k: 'run', a: [85, 42], b: [82.6, 47.2], c: 0 },
      { k: 'run', a: [70, 53], b: [74.5, 57.5], c: 0.2 },
      { k: 'run', a: [69, 39], b: [73, 43], c: 0 },
    ],
    zones: [{ type: 'circle', cx: 80.5, cy: 50, r: 9.5, label: { es: '5 s', en: '5 s' } }],
    shapes: [],
  },
  {
    id: 'block',
    name: { es: 'Bloque defensivo', en: 'Defensive block' },
    moment: { es: 'Organización defensiva', en: 'Defensive organisation' },
    desc: {
      es: 'Cuando el rival tiene el balón asentado, defendemos juntos en un 1-4-4-2 medio: líneas cerca, presión orientada hacia la banda y saltos coordinados.',
      en: 'When the opponent has settled possession we defend together in a mid-block 1-4-4-2: lines close together, pressing them towards the touchline and stepping up in sync.',
    },
    principles: {
      es: ['Equipo corto: menos de 30 metros entre la primera y la última línea', 'Orientar la presión hacia fuera y saltar con un disparador', 'Basculaciones coordinadas: el bloque se mueve unido'],
      en: ['A compact team: under 30 metres from first to last line', 'Show them outside and press on a trigger', 'Shift together: the block moves as one'],
    },
    key: { es: 'Juntos y compactos', en: 'Together and compact' },
    team: { 1: [9, 37], 2: [33, 59], 4: [31, 46], 5: [31, 33], 3: [33, 20], 7: [49, 61], 8: [46, 47], 6: [45, 35], 11: [47, 22], 9: [60, 46], 10: [59, 33] },
    opp: [[96, 34], [57, 63], [71, 47], [71, 25], [60, 8], [65, 37], [53, 52], [52, 24], [39, 65], [38, 7], [38, 40]],
    ball: [57, 61.2], owner: 0,
    arrows: [
      { k: 'run', a: [49, 61], b: [54.6, 61.2], c: 0 },
      { k: 'run', a: [60, 46], b: [64.5, 49], c: 0.25 },
      { k: 'run', a: [33, 59], b: [36.5, 63], c: 0 },
    ],
    zones: [{ type: 'rect', x: 29, y: 17, w: 34, h: 47 }],
    measure: { x1: 31, x2: 60, y: 69.8, label: { es: '29 m', en: '29 m' } },
    shapes: [[3, 5, 4, 2], [11, 6, 8, 7], [10, 9]],
  },
  {
    id: 'transition',
    name: { es: 'Transición ofensiva', en: 'Attacking transition' },
    moment: { es: 'Transición ofensiva', en: 'Attacking transition' },
    desc: {
      es: 'Al recuperar, lo primero es mirar hacia delante. Si el rival está desordenado, atacamos el espacio en pocos pases; si no, aseguramos la posesión y volvemos a organizarnos.',
      en: 'When we win the ball, the first look is forward. If the opponent is disorganised we attack the space in a few passes; if not, we secure possession and reorganise.',
    },
    principles: {
      es: ['Primer pase hacia delante si hay ventaja', 'Desmarques de ruptura inmediatos del 9 y los extremos', 'Sin ventaja: pausa, posesión y reorganizar'],
      en: ['First pass forward if there is an advantage', 'Immediate runs in behind from the 9 and the wingers', 'No advantage: pause, keep the ball and reorganise'],
    },
    key: { es: 'Mirar hacia delante', en: 'Look forward first' },
    team: { 1: [10, 34], 4: [32, 45], 5: [32, 24], 2: [41, 58], 3: [41, 11], 6: [46, 36], 8: [56, 47], 10: [58, 25], 9: [63, 37], 7: [53, 61], 11: [53, 8] },
    opp: [[99, 34], [50, 44], [49, 28], [43, 52], [42, 20], [61, 57], [60, 12], [69, 44], [69, 28], [76, 54], [76, 15]],
    ball: [47.6, 36], owner: 6,
    arrows: [
      { k: 'pass', a: [47.6, 35.4], b: [56.6, 26.2], c: -0.1 },
      { k: 'pass', a: [59.4, 25.6], b: [85, 36], c: -0.18 },
      { k: 'run', a: [63, 37], b: [84, 37.5], c: 0.12 },
      { k: 'run', a: [53, 61], b: [79, 56], c: -0.1 },
      { k: 'run', a: [53, 8], b: [79, 14], c: 0.1 },
    ],
    zones: [{ type: 'rect', x: 72, y: 22, w: 22, h: 26, label: { es: 'Espacio', en: 'Space' } }],
    shapes: [],
  },
];

const el = (name, attrs = {}, parent) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
};

export function initBoard({ reduceMotion }) {
  const root = document.getElementById('tactic');
  const svg = document.getElementById('pitch');
  const tabsEl = document.getElementById('phaseTabs');
  const panel = document.getElementById('phasePanel');
  const playBtn = document.getElementById('phasePlay');
  if (!root || !svg) return;

  root.style.setProperty('--phase-ms', `${PHASE_MS}ms`);
  const mq = window.matchMedia('(max-width: 960px)');
  let vertical = mq.matches;
  let index = 0;
  let playing = !reduceMotion;
  let inView = false;
  let timer = 0;
  let arrowSeq = 0;
  const pos = {};           // live player positions (pitch coords)
  const tokens = {};
  const opps = [];

  // ---- projection ----
  const P = ([x, y]) => (vertical ? [y, W - x] : [x, y]);
  const setViewBox = () => {
    const m = 3;
    svg.setAttribute('viewBox', vertical ? `${-m} ${-m} ${H + 2 * m} ${W + 2 * m + 2}` : `${-m} ${-m} ${W + 2 * m} ${H + 2 * m + 2.5}`);
  };

  // ---- static layers ----
  const defs = el('defs', {}, svg);
  const mk = (id, color) => {
    const m = el('marker', { id, viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '4.2', markerHeight: '4.2', orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: color }, m);
  };
  mk('ah-pass', '#f4f8fb');
  mk('ah-run', '#3ddbd0');

  const pitchG = el('g', { class: 'p-pitch' }, svg);
  const zonesG = el('g', {}, svg);
  const shapesG = el('g', {}, svg);
  const arrowsG = el('g', {}, svg);
  const oppG = el('g', {}, svg);
  const teamG = el('g', {}, svg);
  const ballG = el('g', { class: 'p-ball' }, svg);
  el('circle', { r: '1.25' }, ballG);
  el('path', { d: 'M0 -.55 L.52 -.17 L.32 .45 L-.32 .45 L-.52 -.17 Z' }, ballG);

  const drawPitch = () => {
    pitchG.replaceChildren();
    const g = el('g', vertical ? { transform: `translate(0 ${W}) rotate(-90)` } : {}, pitchG);
    el('rect', { class: 'p-grass', x: -3, y: -3, width: W + 6, height: H + 6, rx: 2.2 }, g);
    for (let i = 0; i < 10; i += 2) el('rect', { class: 'p-stripe', x: i * 10.5, y: 0, width: 10.5, height: H }, g);
    const L = el('g', { class: 'p-lines' }, g);
    el('rect', { x: 0, y: 0, width: W, height: H }, L);
    el('line', { x1: W / 2, y1: 0, x2: W / 2, y2: H }, L);
    el('circle', { cx: W / 2, cy: H / 2, r: 9.15 }, L);
    el('circle', { class: 'spot', cx: W / 2, cy: H / 2, r: 0.45 }, L);
    for (const side of [0, 1]) {
      const sx = (x) => (side ? W - x : x);
      el('rect', { x: side ? W - 16.5 : 0, y: 13.84, width: 16.5, height: 40.32 }, L);
      el('rect', { x: side ? W - 5.5 : 0, y: 24.84, width: 5.5, height: 18.32 }, L);
      el('circle', { class: 'spot', cx: sx(11), cy: H / 2, r: 0.4 }, L);
      // penalty arc (outside the box): circle r 9.15 around spot, intersects x=16.5 at dy = 7.31
      const ax = sx(16.5);
      el('path', { d: `M${ax} ${H / 2 - 7.31} A9.15 9.15 0 0 ${side ? 0 : 1} ${ax} ${H / 2 + 7.31}` }, L);
      el('rect', { x: side ? W : -2, y: 30.34, width: 2, height: 7.32 }, L);
      for (const cy of [0, H]) {
        const cx = side ? W : 0;
        const dx = side ? -1 : 1, dy = cy ? -1 : 1;
        el('path', { d: `M${cx + dx} ${cy} A1 1 0 0 ${(side ^ (cy ? 1 : 0)) ? 0 : 1} ${cx} ${cy + dy}` }, L);
      }
    }
  };

  // ---- tokens ----
  const place = (node, xy) => {
    const [px, py] = P(xy);
    node.style.transform = `translate(${px}px, ${py}px)`;
  };
  for (let n = 1; n <= 11; n++) {
    const g = el('g', { class: `tok${n === 1 ? ' tok--gk' : ''}`, 'data-n': n }, teamG);
    el('circle', { class: 'hit', r: 4.4 }, g);
    el('circle', { class: 'body', r: 2.35 }, g);
    const tx = el('text', {}, g); tx.textContent = n;
    g.style.transitionDelay = `${(n % 6) * 30}ms`;
    tokens[n] = g;
  }
  for (let i = 0; i < 11; i++) {
    const g = el('g', { class: 'opp' }, oppG);
    el('circle', { r: 1.95 }, g);
    el('path', { d: 'M-.8 -.8 L.8 .8 M.8 -.8 L-.8 .8' }, g);
    g.style.transitionDelay = `${(i % 5) * 25}ms`;
    opps.push(g);
  }

  // ---- arrows ----
  const curvePath = (a, b, c) => {
    const [ax, ay] = P(a), [bx, by] = P(b);
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const dx = bx - ax, dy = by - ay;
    const cx = mx - dy * c, cy = my + dx * c;
    return `M${ax.toFixed(2)} ${ay.toFixed(2)} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`;
  };

  const renderFx = (ph, animate) => {
    // fade out previous
    for (const g of [zonesG, shapesG, arrowsG]) {
      [...g.children].forEach((c) => {
        c.classList.add('is-hidden');
        setTimeout(() => c.remove(), animate ? 420 : 0);
      });
    }
    const lang = getLang();
    const zg = el('g', { class: `p-fx${animate ? ' is-hidden' : ''}` }, zonesG);
    for (const z of ph.zones || []) {
      if (z.type === 'rect') {
        const [x1, y1] = P([z.x, z.y]); const [x2, y2] = P([z.x + z.w, z.y + z.h]);
        el('rect', { class: 'p-zone', x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1), rx: 1.2 }, zg);
      } else {
        const [cx, cy] = P([z.cx, z.cy]);
        el('circle', { class: 'p-zone', cx, cy, r: z.r }, zg);
      }
      if (z.label) {
        let lx, ly;
        if (z.type === 'rect') {
          const [x1, y1] = P([z.x, z.y]); const [x2, y2] = P([z.x + z.w, z.y + z.h]);
          lx = Math.min(x1, x2) + 0.4; ly = Math.min(y1, y2) - 1.1;
        } else {
          const [cx, cy] = P([z.cx, z.cy]);
          lx = cx + z.r * 0.74 + 0.6; ly = cy + z.r * 0.74 + 1.8;
        }
        const tx = el('text', { class: 'p-zone-label', x: lx.toFixed(2), y: ly.toFixed(2) }, zg);
        tx.textContent = z.label[lang];
      }
    }
    if (ph.measure) {
      const m = ph.measure;
      const a = P([m.x1, m.y]), b = P([m.x2, m.y]);
      el('path', { class: 'p-measure', d: `M${a[0]} ${a[1]} L${b[0]} ${b[1]}` }, zg);
      const tickLen = 0.9;
      for (const p of [a, b]) {
        el('path', { class: 'p-measure', d: vertical ? `M${p[0] - tickLen} ${p[1]} L${p[0] + tickLen} ${p[1]}` : `M${p[0]} ${p[1] - tickLen} L${p[0]} ${p[1] + tickLen}` }, zg);
      }
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const tx = el('text', { class: 'p-measure-label', x: vertical ? mid[0] - 1.6 : mid[0], y: vertical ? mid[1] : mid[1] - 1.1, 'text-anchor': 'middle' }, zg);
      if (vertical) tx.setAttribute('transform', `rotate(-90 ${mid[0] - 1.6} ${mid[1]})`);
      tx.textContent = m.label[lang];
    }
    const sg = el('g', { class: `p-fx${animate ? ' is-hidden' : ''}` }, shapesG);
    sg.dataset.shapes = '1';
    drawShapes(ph, sg);

    const ag = el('g', {}, arrowsG);
    const masks = [];
    for (const a of ph.arrows || []) {
      const id = `am${++arrowSeq}`;
      const d = curvePath(a.a, a.b, a.c || 0);
      const mask = el('mask', { id, maskUnits: 'userSpaceOnUse' }, defs);
      const mp = el('path', { class: 'p-arrow-mask', d, pathLength: 1 }, mask);
      el('path', { class: a.k === 'pass' ? 'p-pass' : 'p-run', d, mask: `url(#${id})`, 'marker-end': `url(#ah-${a.k})` }, ag);
      masks.push({ mp, mask });
    }
    const reveal = () => {
      zg.classList.remove('is-hidden');
      sg.classList.remove('is-hidden');
      masks.forEach(({ mp }, i) => setTimeout(() => mp.classList.add('is-drawn'), animate ? i * 160 : 0));
    };
    if (animate && !reduceMotion) setTimeout(reveal, 650);
    else { masks.forEach(({ mp }) => mp.classList.add('is-drawn')); reveal(); }
    // clean old masks
    [...defs.querySelectorAll('mask')].slice(0, -masks.length || undefined).forEach((m) => {
      if (!masks.some((x) => x.mask === m)) setTimeout(() => m.remove(), 450);
    });
  };

  const drawShapes = (ph, sg) => {
    sg.replaceChildren();
    for (const line of ph.shapes || []) {
      const pts = line.map((n) => P(pos[n]).map((v) => v.toFixed(2)).join(' ')).join(' L');
      el('path', { class: 'p-shape', d: `M${pts}` }, sg);
    }
  };

  // ---- phase rendering ----
  const renderPanel = (ph, i) => {
    const lang = getLang();
    panel.classList.remove('is-swapping'); void panel.offsetWidth; panel.classList.add('is-swapping');
    panel.setAttribute('aria-labelledby', `tab-${ph.id}`);
    panel.id = 'phasePanel';
    panel.innerHTML = `
      <span class="phase__n" aria-hidden="true">0${i + 1}</span>
      <p class="phase__moment">${ph.moment[lang]}</p>
      <h3 class="h3 phase__title">${ph.name[lang]}</h3>
      <p class="phase__desc">${ph.desc[lang]}</p>
      <ul class="phase__list">${ph.principles[lang].map((p) => `<li>${p}</li>`).join('')}</ul>
      <p class="phase__key"><span>${t('key')}:</span> <strong>${ph.key[lang]}</strong></p>`;
  };

  const renderTabs = () => {
    const lang = getLang();
    tabsEl.replaceChildren();
    PHASES.forEach((ph, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab';
      b.id = `tab-${ph.id}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'phasePanel');
      b.setAttribute('aria-selected', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
      b.innerHTML = `<span class="tab__n">0${i + 1}</span><span class="tab__t">${ph.name[lang]}</span><span class="tab__prog" aria-hidden="true"></span>`;
      b.setAttribute('aria-label', ph.name[lang]);
      b.addEventListener('click', () => { stop(); go(i, true); });
      tabsEl.appendChild(b);
    });
  };
  tabsEl.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in keys || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      stop();
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? PHASES.length - 1 : (index + keys[e.key] + PHASES.length) % PHASES.length;
      go(n, true);
      tabsEl.children[n]?.focus();
    }
  });

  const syncTabs = () => {
    [...tabsEl.children].forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
      const prog = b.querySelector('.tab__prog');
      if (prog) { prog.style.animation = 'none'; void prog.offsetWidth; prog.style.animation = ''; }
    });
    const active = tabsEl.children[index];
    if (active && tabsEl.scrollWidth > tabsEl.clientWidth) {
      tabsEl.scrollTo({ left: active.offsetLeft - 8, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  const go = (i, animate = true) => {
    index = i;
    const ph = PHASES[i];
    for (let n = 1; n <= 11; n++) {
      pos[n] = [...ph.team[n]];
      place(tokens[n], pos[n]);
      tokens[n].classList.toggle('is-ball-owner', ph.owner === n);
    }
    ph.opp.forEach((xy, k) => place(opps[k], xy));
    place(ballG, ph.ball);
    renderFx(ph, animate);
    renderPanel(ph, i);
    syncTabs();
    schedule();
  };

  // ---- autoplay ----
  const updatePlayUI = () => {
    root.classList.toggle('is-playing', playing && inView);
    playBtn.setAttribute('aria-label', playing ? t('pause') : t('play'));
  };
  const schedule = () => {
    clearTimeout(timer);
    updatePlayUI();
    if (playing && inView) timer = setTimeout(() => go((index + 1) % PHASES.length, true), PHASE_MS);
  };
  const stop = () => { playing = false; schedule(); };
  playBtn.addEventListener('click', () => {
    playing = !playing;
    if (playing) go((index + 1) % PHASES.length, true); else schedule();
  });
  new IntersectionObserver(([en]) => {
    const was = inView;
    inView = en.isIntersecting;
    if (inView !== was) {
      // restart the progress bar when coming back into view
      if (inView) syncTabs();
      schedule();
    }
  }, { threshold: 0.35 }).observe(root);

  // ---- dragging ----
  let drag = null;
  const toPitch = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const [x, y] = vertical ? [W - p.y, p.x] : [p.x, p.y];
    return [Math.max(0, Math.min(W, x)), Math.max(0, Math.min(H, y))];
  };
  teamG.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('.tok');
    if (!g) return;
    e.preventDefault();
    stop();
    drag = { g, n: +g.dataset.n, id: e.pointerId };
    g.classList.add('is-dragging');
    g.setPointerCapture(e.pointerId);
  });
  teamG.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    pos[drag.n] = toPitch(e);
    place(drag.g, pos[drag.n]);
    const sg = shapesG.lastElementChild;
    if (sg) drawShapes(PHASES[index], sg);
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.g.classList.remove('is-dragging');
    drag = null;
  };
  teamG.addEventListener('pointerup', endDrag);
  teamG.addEventListener('pointercancel', endDrag);
  // touch: only block scrolling when the gesture starts on a token
  teamG.style.touchAction = 'none';

  // ---- orientation & language ----
  const rebuild = () => {
    setViewBox();
    drawPitch();
    // re-place without transitions
    svg.querySelectorAll('.tok, .opp, .p-ball').forEach((n) => (n.style.transition = 'none'));
    go(index, false);
    void svg.getBoundingClientRect();
    requestAnimationFrame(() => svg.querySelectorAll('.tok, .opp, .p-ball').forEach((n) => (n.style.transition = '')));
  };
  mq.addEventListener('change', () => { vertical = mq.matches; rebuild(); });
  onLangChange(() => {
    renderTabs();
    const ph = PHASES[index];
    renderPanel(ph, index);
    renderFx(ph, false);
    updatePlayUI();
    svg.querySelector('desc').textContent = t('pitch');
  });

  renderTabs();
  rebuild();
  svg.querySelector('desc').textContent = t('pitch');
}
