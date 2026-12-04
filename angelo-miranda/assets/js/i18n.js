// Spanish lives in the HTML. English lives here. Switching restores/replaces in place.

const EN = {
  'skip': 'Skip to content',
  'nav.profile': 'Profile',
  'nav.game': 'Game model',
  'nav.method': 'Methodology',
  'nav.career': 'Career',
  'nav.contact': 'Contact',
  'nav.cta': 'Contact',

  'hero.hint': 'Tap & spin',
  'hero.status': 'Available · 2026/27 season',
  'hero.kicker': 'Football coach',
  'hero.role': 'Spanish Football Coach Level I · Coerver Coaching, levels 1–4',
  'hero.tagline': 'I develop players and build teams that want the ball: positional play, counter-pressing and a dressing room that pulls in the same direction.',
  'hero.cta1': "Let's talk",
  'hero.cta2': 'See my game model',
  'hero.chip1': 'Logroño · La Rioja, Spain',
  'hero.chip2': 'Spanish · English',
  'hero.chip3': 'Driving licence & own car',
  'hero.scroll': 'Scroll',

  't1': 'Positional play',
  't2': 'Counter-pressing',
  't3': 'Coerver Coaching',
  't4': 'Whole-player development',
  't5': 'The dressing room is a family',

  'stats.title': 'Career in numbers',
  'stats.s1': 'seasons on the bench',
  'stats.s2': 'clubs and academies',
  'stats.s3': 'league title',
  'stats.s4': 'in national and international tournaments',
  'stats.strip1': 'Copa Federación semi-finalist',
  'stats.strip2': 'U-19 National League',
  'stats.strip3': 'Coerver level 4',

  'profile.alt': 'Angelo Miranda on the pitch in S.D. Logroñés training kit',
  'profile.kicker': 'Profile',
  'profile.title': 'Hard work, discipline and a dressing room that feels like family.',
  'profile.p1': "I see myself as a hard-working, disciplined coach. Ambitious about results, but always through day-to-day work, following each club's guidelines and with the Sporting Director as the reference.",
  'profile.p2': "Since 2018 I have coached from U-11 up to the U-19 National League, coordinated an academy's methodology and trained other coaches. That mix has taught me to adapt the message to every age group without giving up a clear game model.",
  'profile.quote': '“Building a family inside the dressing room, where we support each other and pull in the same direction, is what will bring us results.”',
  'profile.f1k': 'Born',
  'profile.f2k': 'Based in',
  'profile.f2v': 'Logroño, La Rioja (Spain)',
  'profile.f3k': 'Languages',
  'profile.f3v': 'Spanish and English',
  'profile.f4k': 'Mobility',
  'profile.f4v': 'Driving licence, own car and willing to relocate',
  'profile.f5k': 'Qualification',
  'profile.f5v': 'Spanish Football Coach (Técnico Deportivo), Level I',
  'profile.f6k': 'Specialism',
  'profile.f6v': 'Youth and academy football',

  'game.kicker': 'Game model',
  'game.title': 'The ball as the starting point.',
  'game.intro': 'A positional 1-4-3-3 inspired by Pep Guardiola: we want the ball, we occupy space well and, when we lose it, we want it back as quickly as possible. Pick a phase to see how the team moves, or drag the players yourself.',
  'game.tabs': 'Phases of play',
  'game.drag': "Drag the players: it's your tactics board.",
  'game.lg1': 'My team',
  'game.lg2': 'Opponent',
  'game.lg3': 'Pass',
  'game.lg4': 'Run / movement',
  'game.lg5': 'Key zone',

  'method.kicker': 'Methodology',
  'method.title': 'Technique first. The game, always.',
  'method.intro': 'My sessions combine Coerver Coaching, in which I am certified across all four levels, with real-game exercises that bring every topic into the team model. Each player progresses at their own pace, but everyone trains for the same idea.',
  'method.pyrTitle': 'Player development pyramid',
  'method.pyrSub': 'Based on Coerver. Tap each level.',
  'method.pilTitle': 'The four pillars',
  'method.pilSub': 'Players develop as a whole, not in parts.',
  'method.p1t': 'Technical',
  'method.p1d': 'Ball mastery with both feet, directional first touch and 1v1. The foundation for everything else.',
  'method.p2t': 'Tactical',
  'method.p2d': 'Understanding the game: where to occupy space, when to speed up and when to pause. Making good decisions.',
  'method.p3t': 'Physical',
  'method.p3d': 'Always with the ball and built into the exercises. Injury prevention and loads adapted to each age group.',
  'method.p4t': 'Psychological',
  'method.p4d': 'Confidence, discipline and the courage to ask for the ball. A healthy dressing room performs better.',
  'method.weekTitle': 'My typical week',
  'method.weekSub': 'Example microcycle with a Saturday match. Tap each day.',
  'method.sesTitle': 'A session in 90 minutes',
  'method.sesSub': 'Like a match: every minute has a purpose.',
  'method.valTitle': 'Managing the group: my non-negotiables',
  'method.v1t': 'Family',
  'method.v1d': 'A united dressing room where everyone supports each other and pulls in the same direction.',
  'method.v2t': 'Discipline',
  'method.v2d': 'Punctuality, effort and respect at every training session, not just at the weekend.',
  'method.v3t': 'Communication',
  'method.v3d': 'Clear, one-to-one feedback. Every player knows what is expected of them and why.',
  'method.v4t': 'Club',
  'method.v4d': "The club's and Sporting Director's guidelines come first. My team is part of a bigger project.",

  'career.kicker': 'Career',
  'career.title': 'From U-11 to the U-19 National League.',
  'career.intro': 'Eight seasons on benches in La Rioja and Navarre, told like a match: from kick-off to the next challenge.',
  'career.c1r': 'Head coach · U-11 and U-12',
  'career.c1d': 'Kick-off: five seasons developing players in the key stage of technical learning.',
  'career.c2w': 'Aug 2022 — Feb 2023',
  'career.c2r': 'Assistant → head coach · U-19 National League',
  'career.c2d': 'I started as assistant coach and took over as head coach during the same season.',
  'career.c2t': 'Promoted to head coach',
  'career.c3w': 'Sep 2022 — Jun 2024',
  'career.c3r': 'Methodology coordinator',
  'career.c3b1': 'National player scouting and squads for national and international tournaments: always in the top three at U-12, U-16 and U-19.',
  'career.c3b2': 'Coerver camps planned by level, age and ability.',
  'career.c3b3': 'Coach education in the Coerver system and exam preparation.',
  'career.c3b4': 'Individual development for players aged 16 to 25 in Aragón and La Rioja.',
  'career.c3b5': 'Academy methodology combining the Morer method and Coerver.',
  'career.c3t': 'Top 3 in tournaments',
  'career.c3alt': 'Morer Academy technical session on an indoor court',
  'career.c4w': 'Sep 2023 — Jun 2024',
  'career.c4r': 'Head coach · U-12 A team',
  'career.c4d': 'League champions in the second phase of the Navarre league.',
  'career.c4t': 'League champions',
  'career.c5w': '2024/25 season',
  'career.c5r': 'Head coach · U-19 National League and U-14 A team',
  'career.c5d': 'Two teams at once, with the development targets set by the club met in both.',
  'career.c5t': 'Targets met',
  'career.c5alt': 'Angelo Miranda holding an S.D. Logroñés shirt',
  'career.c6w': '2025/26 season',
  'career.c6r': 'Head coach · U-16 (Segunda Cadete)',
  'career.c6d': 'Copa Federación semi-finalists.',
  'career.c6t': 'Copa Federación semi-final',
  'career.c7w': '2026/27 season',
  'career.c7c': 'Your club',
  'career.c7r': 'Next challenge',
  'career.c7d': 'Available to join a new project, ready to bring hard work, method and a clear game model.',
  'career.c7b': "Let's talk",

  'edu.kicker': 'Education',
  'edu.title': 'Always learning.',
  'edu.e1': 'Spanish Football Coach (Técnico Deportivo) · Level I',
  'edu.e2': 'Coerver Coaching · Levels 1, 2, 3 and 4',
  'edu.e3': 'Methodology course · Club philosophy',
  'edu.e3o': 'Milan Academy',

  'gal.kicker': 'On the pitch',
  'gal.title': 'From the touchline.',
  'gal.a1': 'Angelo Miranda giving instructions from the touchline',
  'gal.a2': 'Angelo Miranda standing by the bench during a match',
  'gal.a3': 'Night match under the floodlights with Angelo Miranda on the touchline',
  'gal.a4': 'Technical session with youth players',
  'gal.c1': 'Giving instructions from the touchline · S.D. Logroñés',
  'gal.c2': 'Reading the game from the bench',
  'gal.c3': 'Under the floodlights',
  'gal.c4': 'Technical session · Morer Academy',

  'contact.kicker': 'Contact',
  'contact.title': 'Looking for a coach for your project?',
  'contact.text': "I'm available for the 2026/27 season, with a driving licence, my own car and willing to relocate. Get in touch and I'll reply as soon as I can.",
  'contact.waSub': 'Quick reply',
  'contact.mailSub': 'Write to me',
  'contact.vcf': 'Save contact',
  'contact.vcfSub': 'Add to your phone',
  'contact.cv': 'Download CV',
  'contact.share': 'Share this profile',
  'contact.qrTitle': 'Take my profile with you',
  'contact.qrText': 'Scan the code with your phone to open this page and share it.',

  'footer.top': 'Back to top',
  'footer.role': 'Football coach · Spanish Football Coach Level I',
  'footer.photos': 'Photos: @fotos_lancina and personal archive.',
};

// Strings used from JavaScript
export const UI = {
  es: {
    title: 'Angelo Miranda · Entrenador de fútbol',
    description: 'Angelo Miranda, entrenador de fútbol. Técnico Deportivo Nivel I y metodología Coerver (niveles 1-4). De Alevín a Juvenil Nacional. Juego de posición 1-4-3-3 y presión tras pérdida. Disponible para la temporada 2026/27.',
    langLabel: 'Switch to English',
    play: 'Reanudar la reproducción automática',
    pause: 'Pausar la reproducción automática',
    pitch: 'Pizarra táctica interactiva con las posiciones del equipo en cada fase del juego.',
    wa: 'Hola Angelo, he visto tu perfil web y me gustaría hablar contigo.',
    mailSubject: 'Contacto desde tu web de entrenador',
    shareText: 'Angelo Miranda, entrenador de fútbol. Juego de posición, presión tras pérdida y vestuario unido.',
    copied: 'Enlace copiado. ¡Ya puedes pegarlo donde quieras!',
    copyFail: 'No se pudo copiar el enlace. Cópialo desde la barra del navegador.',
    phase: 'Fase',
    key: 'Clave',
    level: 'Nivel',
    min: 'min',
  },
  en: {
    title: 'Angelo Miranda · Football coach',
    description: 'Angelo Miranda, football coach. Spanish Football Coach Level I and Coerver Coaching (levels 1-4). From U-11 to the U-19 National League. Positional 1-4-3-3 and counter-pressing. Available for the 2026/27 season.',
    langLabel: 'Cambiar a español',
    play: 'Resume autoplay',
    pause: 'Pause autoplay',
    pitch: "Interactive tactics board showing the team's positions in each phase of play.",
    wa: "Hi Angelo, I've seen your website and I'd like to talk to you.",
    mailSubject: 'Contact from your coaching website',
    shareText: 'Angelo Miranda, football coach. Positional play, counter-pressing and a united dressing room.',
    copied: 'Link copied. Paste it wherever you like!',
    copyFail: "Couldn't copy the link. Copy it from the browser's address bar.",
    phase: 'Phase',
    key: 'Key',
    level: 'Level',
    min: 'min',
  },
};

const STORE_KEY = 'am-lang';
const listeners = new Set();
const originals = new Map(); // element -> { html, attrs: {name: value} }
let current = 'es';

function pickInitial() {
  const url = new URL(location.href);
  const q = url.searchParams.get('lang');
  if (q === 'es' || q === 'en') return q;
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch { /* private mode */ }
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es'];
  const first = (langs[0] || 'es').toLowerCase();
  return /^(es|ca|eu|gl)\b/.test(first) ? 'es' : 'en';
}

function snapshot() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!originals.has(el)) originals.set(el, { html: el.innerHTML, attrs: {} });
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const rec = originals.get(el) || { html: null, attrs: {} };
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [name] = pair.split(':');
      if (!(name in rec.attrs)) rec.attrs[name] = el.getAttribute(name);
    });
    originals.set(el, rec);
  });
}

function apply(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const rec = originals.get(el);
    if (lang === 'en' && EN[key] != null) el.textContent = EN[key];
    else if (rec && rec.html != null) el.innerHTML = rec.html;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const rec = originals.get(el);
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [name, key] = pair.split(':');
      if (lang === 'en' && EN[key] != null) el.setAttribute(name, EN[key]);
      else if (rec && rec.attrs[name] != null) el.setAttribute(name, rec.attrs[name]);
    });
  });
  const ui = UI[lang];
  document.documentElement.lang = lang;
  document.title = ui.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', ui.description);
  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.setAttribute('aria-label', ui.langLabel);
}

export function getLang() { return current; }
export function t(key) { return UI[current][key]; }
export function onLangChange(fn) { listeners.add(fn); }

export function setLang(lang, { persist = true } = {}) {
  current = lang;
  apply(lang);
  if (persist) { try { localStorage.setItem(STORE_KEY, lang); } catch { /* ignore */ } }
  listeners.forEach((fn) => fn(lang));
}

export function initI18n() {
  snapshot();
  current = pickInitial();
  if (current !== 'es') apply(current);
  else apply('es');
  const toggle = document.getElementById('langToggle');
  toggle?.addEventListener('click', () => setLang(current === 'es' ? 'en' : 'es'));
}
