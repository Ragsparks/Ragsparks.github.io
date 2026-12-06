(() => {
  const $ = id => document.getElementById(id);

  // Comparador antes / después del hero
  const A = $('imgA'), D = $('imgD'), h = $('tHome'), f = $('tFicha');
  if (A && D && h && f) {
    const set = ficha => {
      A.src = ficha ? '/assets/img/antes-ficha.jpg' : '/assets/img/antes-home.jpg';
      D.src = ficha ? '/assets/img/despues-ficha.jpg' : '/assets/img/despues-home.jpg';
      A.alt = ficha ? 'Listado antiguo de chupeteros en el móvil' : 'Portada antigua de mamimemima en el móvil';
      D.alt = ficha ? 'Ficha nueva de chupetero en el móvil' : 'Portada nueva de mamimemima en el móvil';
      h.setAttribute('aria-pressed', String(!ficha));
      f.setAttribute('aria-pressed', String(ficha));
    };
    h.addEventListener('click', () => set(false));
    f.addEventListener('click', () => set(true));
  }

  const spark = '<svg width="26" height="26" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2 L20 14 L32 17 L20 20 L17 32 L14 20 L2 17 L14 14 Z" fill="var(--spark)"/></svg>';
  const signs = [
    ['Tarda en abrir en el móvil', 'Y es donde compran casi todos tus clientes.'],
    ['Cada color es un producto', 'El catálogo parece repetido y cuesta encontrar lo que buscas.'],
    ['El envío sale al final', 'Un coste que aparece en el último paso hace que muchos abandonen el carrito.'],
    ['Da miedo tocar algo', 'Un módulo o un plugin se rompe y no sabes a quién llamar.'],
    ['El diseño se ha quedado viejo', 'Tus productos han mejorado; la tienda no.'],
    ['Siempre hay rebaja', 'Un descuento que nunca se quita ya no convence a nadie.']
  ];
  if ($('signs')) $('signs').innerHTML = signs.map(s => `<div class="sign">${spark}<b>${s[0]}</b><span>${s[1]}</span></div>`).join('');

  const days = [['Día 1', 'Videollamada, tienda nueva y accesos', 'you'], ['Día 2', 'Diagnóstico y propuesta de catálogo', ''], ['Día 3', 'Diseño. Tú revisas el catálogo', 'you'], ['Día 4', 'Diseño, envíos y pagos', ''], ['Día 5', 'Productos y fotos', ''], ['Día 6', 'Redirecciones. Tú lo pruebas en tu móvil', 'you'], ['Día 7', 'Retoques y repaso final', ''], ['Día 8', 'La tienda pasa a tu nombre', 'you'], ['Día 9', '¡Reabrimos!', 'go'], ['Día 10', 'Margen para imprevistos', '']];
  if ($('days')) $('days').innerHTML = days.map(d => `<div class="day ${d[2]}"><b>${d[0]}</b><span>${d[1]}</span></div>`).join('');

  // [nombre, precio lanzamiento, precio normal, para quién, productos máx., días, incluye, destacado]
  const plans = [
    ['Esencial', '790', '990', 'Para empezar con buen pie', '50', '8', ['Diseño nuevo, rápido en el móvil', 'Catálogo con colores y fotos', 'Todas tus direcciones redirigidas', 'Envíos, pagos y textos legales', 'Un mes vigilando Google'], ''],
    ['Tienda completa', '1.290', '1.690', 'Para la mayoría de tiendas', '150', '10', ['Todo lo del Esencial', 'Tus clientes registrados, con email de aviso', 'Tus opiniones reales importadas', 'Informe de antes y después a los 90 días'], 'star'],
    ['Tienda grande', '1.890', '2.490', 'Para catálogos amplios', '300', '15', ['Todo lo de Tienda completa', 'Dos meses vigilando Google', 'Repaso de catálogo y precios contigo'], '']
  ];
  if ($('plans')) $('plans').innerHTML = plans.map(p => `<div class="plan ${p[7]}"><div class="top"><h3>${p[0]}</h3>${p[7] ? '<span class="badge">Recomendado</span>' : ''}</div><p class="who">${p[3]}</p><div class="pr"><b>${p[1]}</b><i>€</i></div><div class="once">Precio de lanzamiento, una sola vez</div><div class="later">Precio normal: ${p[2]} €</div><div class="stats"><div><strong>${p[4]}</strong>productos máx.</div><div><strong>${p[5]} días</strong>laborables</div></div><ul>${p[6].map(x => `<li>${x}</li>`).join('')}</ul><a class="btn ${p[7] ? '' : 'line'}" href="#contacto" data-interes="el plan ${p[0]} (${p[1]} €)">Me interesa ${p[0]}</a><a class="meet" data-cita href="#contacto">o agenda una videollamada</a></div>`).join('');

  // Botones de pago (los enlaces se configuran en PAGOS, en index.html)
  const P = window.PAGOS || (typeof PAGOS !== 'undefined' ? PAGOS : {});
  const pay = [
    ['anticipoEsencial', 'Anticipo Esencial', '395 €', '50 % de 790 €', 'Reserva tu fecha. El resto, al abrir.'],
    ['anticipoCompleta', 'Anticipo Tienda completa', '645 €', '50 % de 1.290 €', 'Reserva tu fecha. El resto, al abrir.'],
    ['anticipoGrande', 'Anticipo Tienda grande', '945 €', '50 % de 1.890 €', 'Reserva tu fecha. El resto, al abrir.'],
    ['limpieza', 'Limpieza a fondo', '290 €', 'pago único', 'Empezamos en cuanto recibimos el acceso.'],
    ['mantBasico', 'Mantenimiento Básico', '39 €', 'al mes', 'Sin permanencia. Cancelas cuando quieras.'],
    ['mantCrecimiento', 'Mantenimiento Crecimiento', '119 €', 'al mes', 'Sin permanencia. Cancelas cuando quieras.']
  ];
  const ok = u => /^https:\/\/(buy|book|checkout)\.stripe\.com\//.test(u || '');
  if ($('pay')) $('pay').innerHTML = pay.map(c => {
    const link = P[c[0]];
    const btn = ok(link)
      ? `<a class="btn" href="${link}" rel="noopener">${c[0].startsWith('mant') ? 'Suscribirme' : 'Pagar con tarjeta'}</a>`
      : `<a class="btn line" href="#contacto" data-plan="${c[1]}">Pídenos el enlace de pago</a>`;
    return `<div class="pc"><div class="nm">${c[1]}</div><div class="amt">${c[2]} <small>+ IVA · ${c[3]}</small></div><p>${c[4]}</p>${btn}</div>`;
  }).join('');

  // "Me interesa": abre un email ya escrito. "Agendar videollamada": página de citas de Google o email.
  const MAIL = 'ragsparks@gmail.com';
  const C = typeof CITA !== 'undefined' && /^https:\/\/(calendar\.app\.google|calendar\.google\.com)\//.test(CITA) ? CITA : '';
  const mailto = (subject, body) => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const interes = x => mailto(`Me interesa: ${x}`,
    `Hola, RAG Sparks:\n\nMe interesa ${x}. ¿Me contáis más?\n\nMi tienda: \nPlataforma: \n\n` +
    `Me gustaría hablarlo en una videollamada por Google Meet. Me vienen bien estos días y horas: \n` +
    `\nGracias.`);
  const cita = C || mailto('Quiero agendar una videollamada',
    'Hola, RAG Sparks:\n\nMe gustaría agendar una videollamada por Google Meet para hablar de mi tienda.\n\nMi tienda: \nMe vienen bien estos días y horas: \n\nGracias.');
  document.querySelectorAll('[data-interes]').forEach(a => { a.href = interes(a.dataset.interes); });
  document.querySelectorAll('[data-cita]').forEach(a => {
    a.href = cita;
    if (C) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  if (C) document.querySelectorAll('.cita-only').forEach(el => { el.hidden = false; });

  // Los botones de pago sin enlace rellenan el mensaje del formulario
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-plan]');
    if (!a) return;
    const m = document.querySelector('#form [name=mensaje]');
    if (m && !m.value) m.value = `Me interesa: ${a.dataset.plan}.`;
  });

  // Formulario: sin servidor, abre el correo con el mensaje escrito
  const form = $('form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const note = $('formNote');
    const bad = [...form.querySelectorAll('[required]')].find(el => !el.checkValidity());
    if (bad) {
      note.textContent = bad.type === 'checkbox' ? 'Marca la casilla de privacidad para poder enviarlo.' : 'Revisa el campo marcado: falta o no es válido.';
      bad.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const body = `Hola, soy ${d.nombre}.\n\nMi tienda: ${d.tienda}\nPlataforma: ${d.plataforma}\nMi email: ${d.email}\n\n${d.mensaje || ''}`;
    location.href = 'mailto:ragsparks@gmail.com?subject=' + encodeURIComponent('Diagnóstico de mi tienda') + '&body=' + encodeURIComponent(body);
    note.textContent = 'Si no se ha abierto tu correo, escríbenos a ragsparks@gmail.com con estos datos.';
  });

  if ($('y')) $('y').textContent = new Date().getFullYear();
})();
