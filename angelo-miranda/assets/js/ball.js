// Real-time football rendered in a fragment shader.
// The panels are the exact central projection of a truncated icosahedron
// (12 pentagons + 20 hexagons) onto a sphere, with puffed panels and seams.

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform mat3 u_rot;
uniform vec3 u_pent[12];
uniform vec3 u_hex[20];

const float HP = 0.429656; // 1 / pentagon face distance (2.32744)
const float HH = 0.441057; // 1 / hexagon face distance (2.26728)

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float vnoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}

void main() {
  float s = 0.5 * min(u_res.x, u_res.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / (s * 0.94);
  float r = length(p);
  float px = 1.0 / (s * 0.94);
  if (r > 1.0 + px) { gl_FragColor = vec4(0.0); return; }

  vec3 n = vec3(p, sqrt(max(0.0, 1.0 - dot(p, p))));
  vec3 d = u_rot * n;

  float b1 = -1e3; float b2 = -1e3; float isP = 0.0; vec3 c1 = vec3(0.0);
  for (int i = 0; i < 12; i++) {
    float sc = dot(d, u_pent[i]) * HP;
    if (sc > b1) { b2 = b1; b1 = sc; isP = 1.0; c1 = u_pent[i]; } else if (sc > b2) { b2 = sc; }
  }
  for (int i = 0; i < 20; i++) {
    float sc = dot(d, u_hex[i]) * HH;
    if (sc > b1) { b2 = b1; b1 = sc; isP = 0.0; c1 = u_hex[i]; } else if (sc > b2) { b2 = sc; }
  }
  float e = (b1 - b2) / max(b1, 1e-4);

  // Puffed panels: tilt the normal away from the panel centre near the seams.
  vec3 cv = c1 * u_rot;                 // panel centre in view space
  vec3 tng = n - cv * dot(n, cv);
  float tl = length(tng);
  tng = tl > 1e-4 ? tng / tl : vec3(0.0);
  float puff = 1.0 - smoothstep(0.0, 0.11, e);
  vec3 np = normalize(n + tng * puff * 0.55);

  // Fine synthetic-leather grain.
  float grain = vnoise(d * 90.0) * 0.6 + vnoise(d * 210.0) * 0.4;

  vec3 white = vec3(0.955, 0.965, 0.975);
  vec3 navy = vec3(0.035, 0.085, 0.165);
  vec3 base = mix(white, navy, isP);
  base *= 0.97 + 0.05 * grain;

  vec3 L = normalize(vec3(-0.55, 0.75, 0.85));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float diff = max(dot(np, L), 0.0);
  float wrap = (dot(np, L) + 0.35) / 1.35;
  wrap = max(wrap, 0.0);

  // Hemisphere ambient: cool sky above, teal bounce below.
  vec3 amb = mix(vec3(0.07, 0.16, 0.2), vec3(0.32, 0.36, 0.42), np.y * 0.5 + 0.5);

  vec3 col = base * (amb + vec3(1.0, 0.98, 0.95) * wrap * 0.95);

  float gloss = mix(50.0, 90.0, isP);
  float spec = pow(max(dot(np, H), 0.0), gloss) * mix(0.55, 0.38, isP) * (0.75 + 0.5 * grain);
  float sheen = pow(max(dot(np, H), 0.0), 7.0) * 0.07;
  col += vec3(1.0) * (spec + sheen) * smoothstep(0.0, 0.03, e);

  // Seam grooves.
  float seam = smoothstep(0.004, 0.018, e);
  col *= mix(0.28, 1.0, seam);

  // Teal rim light from the right (brand colour) + soft occlusion at the bottom.
  float rim = pow(1.0 - n.z, 2.6);
  float side = clamp(dot(normalize(n.xy + vec2(1e-4)), normalize(vec2(0.85, -0.35))), 0.0, 1.0);
  col += vec3(0.24, 0.86, 0.82) * rim * side * 0.75;
  col *= mix(0.62, 1.0, smoothstep(-1.0, 0.25, n.y));
  col *= 1.0 - 0.25 * pow(1.0 - n.z, 4.0);

  col = pow(col, vec3(0.94));
  float alpha = 1.0 - smoothstep(1.0 - 1.5 * px, 1.0 + 0.5 * px, r);
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function geometry() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const v = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    v.push([0, a, b * phi], [a, b * phi, 0], [b * phi, 0, a]);
  }
  const norm = (p) => { const l = Math.hypot(...p); return p.map((x) => x / l); };
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const hex = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) {
    if (Math.abs(dist(v[i], v[j]) - 2) < 1e-6 && Math.abs(dist(v[j], v[k]) - 2) < 1e-6 && Math.abs(dist(v[i], v[k]) - 2) < 1e-6) {
      hex.push(norm([0, 1, 2].map((c) => v[i][c] + v[j][c] + v[k][c])));
    }
  }
  return { pent: v.map(norm), hex };
}

// 3x3 helpers (row-major arrays of 9)
const mul = (a, b) => {
  const o = new Array(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  }
  return o;
};
const axisAngle = (x, y, z, ang) => {
  const c = Math.cos(ang), s = Math.sin(ang), t = 1 - c;
  return [
    t * x * x + c, t * x * y - s * z, t * x * z + s * y,
    t * x * y + s * z, t * y * y + c, t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c,
  ];
};
const orthonormalize = (m) => {
  const r0 = [m[0], m[1], m[2]];
  let l = Math.hypot(...r0); r0.forEach((_, i) => (r0[i] /= l));
  let r1 = [m[3], m[4], m[5]];
  const d = r0[0] * r1[0] + r0[1] * r1[1] + r0[2] * r1[2];
  r1 = r1.map((x, i) => x - d * r0[i]);
  l = Math.hypot(...r1); r1 = r1.map((x) => x / l);
  const r2 = [r0[1] * r1[2] - r0[2] * r1[1], r0[2] * r1[0] - r0[0] * r1[2], r0[0] * r1[1] - r0[1] * r1[0]];
  return [...r0, ...r1, ...r2];
};

export function initBall({ reduceMotion }) {
  const wrap = document.getElementById('ball');
  const canvas = document.getElementById('ballCanvas');
  if (!wrap || !canvas) return;

  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { document.documentElement.classList.add('no-webgl'); return; }

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (err) {
    console.warn('Ball shader fallback:', err);
    document.documentElement.classList.add('no-webgl');
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const { pent, hex } = geometry();
  gl.uniform3fv(gl.getUniformLocation(prog, 'u_pent'), new Float32Array(pent.flat()));
  gl.uniform3fv(gl.getUniformLocation(prog, 'u_hex'), new Float32Array(hex.flat()));
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uRot = gl.getUniformLocation(prog, 'u_rot');
  gl.clearColor(0, 0, 0, 0);

  // Orientation: object -> view. Start with a pentagon roughly facing the viewer.
  let M = mul(axisAngle(1, 0, 0, 0.42), axisAngle(0, 1, 0, -0.58));
  let w = [0, 0, 0]; // angular velocity (rad/s) in view space
  let raf = 0, last = 0, frames = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.round(canvas.clientWidth * dpr);
    if (size > 0 && (canvas.width !== size || canvas.height !== size)) {
      canvas.width = size; canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
  };

  const draw = () => {
    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniformMatrix3fv(uRot, false, new Float32Array(M)); // column-major read of M == M^T (view -> object)
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  let dragging = false;
  const tick = (now) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    const speed = Math.hypot(...w);
    if (speed > 1e-4) {
      M = mul(axisAngle(w[0] / speed, w[1] / speed, w[2] / speed, speed * dt), M);
      if (++frames % 120 === 0) M = orthonormalize(M);
    }
    if (!dragging) {
      const k = Math.exp(-dt * 1.25);
      w = w.map((x) => x * k);
    }
    draw();
    if (dragging || Math.hypot(...w) > 0.02) raf = requestAnimationFrame(tick);
    else { raf = 0; last = 0; }
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  // Intro spin: a short roll that settles (no perpetual motion).
  draw();
  if (!reduceMotion) { w = [1.2, -4.2, 0.3]; setTimeout(wake, 550); }

  // Drag to spin.
  let lx = 0, ly = 0, lt = 0, moved = 0;
  wrap.addEventListener('pointerdown', (e) => {
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lt = performance.now();
    wrap.setPointerCapture(e.pointerId);
    wrap.classList.add('is-touched');
    w = [0, 0, 0];
    wake();
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - lx, dy = e.clientY - ly;
    const dt = Math.max(8, now - lt) / 1000;
    lx = e.clientX; ly = e.clientY; lt = now;
    moved += Math.abs(dx) + Math.abs(dy);
    const radius = canvas.clientWidth / 2;
    const ang = Math.hypot(dx, dy) / radius;
    if (ang > 0) {
      const ax = dy / Math.hypot(dx, dy), ay = dx / Math.hypot(dx, dy);
      M = mul(axisAngle(ax, ay, 0, ang), M);
      const sp = Math.min(ang / dt, 24);
      w = [ax * sp, ay * sp, 0];
    }
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false;
    if (performance.now() - lt > 80) w = [0, 0, 0];
    if (moved < 6) {
      // A tap is a kick.
      w = [-(5 + Math.random() * 3), (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 2];
      if (!reduceMotion) {
        wrap.classList.remove('is-kicked'); void wrap.offsetWidth; wrap.classList.add('is-kicked');
      }
    }
    try { wrap.releasePointerCapture(e.pointerId); } catch { /* noop */ }
    wake();
  };
  wrap.addEventListener('pointerup', release);
  wrap.addEventListener('pointercancel', release);

  // Scrolling rolls the ball.
  if (!reduceMotion) {
    let lastY = window.scrollY;
    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(wrap);
    window.addEventListener('scroll', () => {
      const y = window.scrollY, dy = y - lastY; lastY = y;
      if (!visible || dragging) return;
      w[0] = Math.max(-14, Math.min(14, w[0] + dy * 0.06));
      wake();
    }, { passive: true });
  }

  window.addEventListener('resize', () => draw(), { passive: true });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); document.documentElement.classList.add('no-webgl'); });
}
