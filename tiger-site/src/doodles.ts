// Hand-drawn doodles for SherrByte (same craft as the TFM site): a dark ink
// line, a colour fill printed slightly off-register underneath, and a shared
// SVG "boil" filter so every line wobbles like frame-by-frame animation.
// Each doodle does what it is — the lens scans, the bubble types, the bot
// blinks, the chart climbs, the arrow hits, the rocket flies, the trophy shines.

const INK = '#1b1b17';
const CLAY = '#e07a4f';
const AMBER = '#f2b25c';
const PEACH = '#f6d3bd';
const MINT = '#9fd3b0';
const SKY = '#a9bdf2';
const RED = '#e5484d';

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
let R = rng(1);
const w = (d: string) => d.replace(/-?\d+(\.\d+)?/g, (n) => (+n + (R() - 0.5) * 2.2).toFixed(1));
const ink = (d: string, extra = '') => `<path class="i" d="${d}" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d: string, fill = CLAY, cls = '') => { const s = w(d); return `<path class="f ${cls}" d="${s}" fill="${fill}" transform="translate(3.5 4)"/>${ink(s)}`; };
const lines = (...ds: string[]) => ds.map((d) => ink(w(d))).join('');
const g = (cls: string, inner: string) => `<g class="${cls}">${inner}</g>`;
const CIRCLE = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}C${cx + r * 0.56} ${cy - r} ${cx + r} ${cy - r * 0.56} ${cx + r} ${cy}C${cx + r} ${cy + r * 0.56} ${cx + r * 0.56} ${cy + r} ${cx} ${cy + r}C${cx - r * 0.56} ${cy + r} ${cx - r} ${cy + r * 0.56} ${cx - r} ${cy}C${cx - r} ${cy - r * 0.56} ${cx - r * 0.56} ${cy - r} ${cx} ${cy - r}Z`;
const STAR = 'M50 8L61 36L91 38L68 57L76 87L50 70L24 87L32 57L9 38L39 36Z';

let uid = 0;
const DRAW: Record<string, () => string> = {
  search: () => g('scan', shape(CIRCLE(42, 42, 27), SKY) + lines('M29 33C31 27 36 23 43 22')
    + `<path d="M63 63L87 87" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`),

  chat: () => shape('M12 22C12 15 17 11 25 11L77 11C84 11 89 15 89 22L89 55C89 62 84 66 77 66L44 66L25 83L29 66L25 66C17 66 12 62 12 55Z', PEACH)
    + `<circle class="dot d1" cx="34" cy="39" r="5.5" fill="${INK}"/><circle class="dot d2" cx="51" cy="39" r="5.5" fill="${INK}"/><circle class="dot d3" cx="68" cy="39" r="5.5" fill="${INK}"/>`,

  bot: () => lines('M50 30L50 16') + `<circle class="led" cx="50" cy="12" r="6" fill="${RED}" stroke="${INK}" stroke-width="3.5"/>`
    + shape('M24 30L76 30C82 30 86 34 86 40L86 74C86 80 82 84 76 84L24 84C18 84 14 80 14 74L14 40C14 34 18 30 24 30Z', SKY)
    + lines('M14 52L6 52L6 64L14 64', 'M86 52L94 52L94 64L86 64', 'M38 70C44 75 56 75 62 70')
    + g('eyes', `<circle cx="36" cy="52" r="6.5" fill="${INK}"/><circle cx="64" cy="52" r="6.5" fill="${INK}"/>`),

  chart: () => lines('M14 12L14 86L90 86')
    + g('bar b1', shape('M24 85L24 64L36 64L36 85Z', PEACH))
    + g('bar b2', shape('M44 85L44 50L56 50L56 85Z', AMBER))
    + g('bar b3', shape('M64 85L64 32L76 32L76 85Z', CLAY))
    + g('trend', ink(w('M20 56L40 38L54 46L82 16'), ' pathLength="100"') + lines('M68 16L84 14L82 30')),

  target: () => g('board', shape(CIRCLE(44, 56, 36), '#fff') + `<path d="${w(CIRCLE(44, 56, 23))}" fill="${CLAY}" opacity=".85"/>` + lines(CIRCLE(44, 56, 23), CIRCLE(44, 56, 10)))
    + g('arrow', `<path d="M44 56L56.7 51.7L48.3 43.3Z" fill="${INK}"/>` + lines('M50 50L94 6', 'M80 20L88.5 20', 'M80 20L80 11.5', 'M86 14L94.5 14', 'M86 14L86 5.5')),

  rocket: () => g('flame', shape('M38 63C30 67 25 74 21 81C29 78 36 74 41 66Z', RED))
    + shape('M73 15C58 18 42 34 36 52L48 64C66 58 82 42 85 27C86 19 80 14 73 15Z', '#fff')
    + `<path d="${w(CIRCLE(62, 38, 6))}" fill="${SKY}"/>` + lines(CIRCLE(62, 38, 6), 'M36 52L21 53L32 40L45 37', 'M48 64L47 79L60 68L63 55'),

  plane: () => shape('M11 49L89 15L62 85L48 58Z', '#fff') + lines('M48 58L89 15', 'M48 58L46 75L56 66'),

  bulb: () => g('rays', lines('M50 -2L50 4', 'M14 12L19 17', 'M86 12L81 17', 'M2 42L9 42', 'M98 42L91 42'))
    + shape('M50 12C30 12 20 28 22 42C24 54 34 58 36 68L64 68C66 58 76 54 78 42C80 28 70 12 50 12Z', '#fff', 'glass')
    + lines('M37 76L63 75', 'M38 83L62 83', 'M43 90L57 90', 'M42 66L44 47L50 55L56 46L58 66'),

  megaphone: () => g('waves', lines('M70 30C76 38 76 54 70 62', 'M80 22C90 34 90 58 80 70'))
    + shape('M16 40L56 20L56 74L16 54Z', AMBER) + lines('M16 40L8 40L8 54L16 54', 'M26 58L32 80L42 78L38 62'),

  trophy: () => g('cup', shape('M28 12L72 12L70 40C68 56 32 56 30 40Z', AMBER)
    + lines('M29 20C14 20 14 40 31 40', 'M71 20C86 20 86 40 69 40', 'M50 55L50 70')
    + shape('M32 70L68 70L71 86L29 86Z', CLAY) + `<path class="shine" d="M40 20L40 36" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`)
    + g('pop', `<path d="${STAR}" transform="translate(72 -6) scale(.26)" fill="${AMBER}" stroke="${INK}" stroke-width="14"/>`),

  pin: () => g('drop', shape('M50 90C50 90 20 60 20 38C20 21 33 10 50 10C67 10 80 21 80 38C80 60 50 90 50 90Z', CLAY)
    + `<path d="${w(CIRCLE(50, 38, 11))}" fill="#fff"/>` + lines(CIRCLE(50, 38, 11))),

  star: () => g('twinkle', shape(STAR, AMBER)),
  spark: () => g('twinkle', shape('M50 9C54 38 62 46 91 50C62 54 54 62 50 91C46 62 38 54 9 50C38 46 46 38 50 9Z', MINT)),
  heart: () => g('beat', shape('M50 83C30 67 13 54 16 36C18 21 36 18 50 34C64 18 83 22 84 36C86 54 70 67 50 83Z', PEACH)),

  globe: () => {
    const id = `sg${++uid}`;
    const mer = [0, 1, 2, 3, 4, 5, 6].map((k) => { const x = 6 + k * 19; return `M${x} 12C${x - 9} 30 ${x - 9} 70 ${x} 88`; });
    return `<defs><clipPath id="${id}"><path d="${CIRCLE(50, 50, 36)}"/></clipPath></defs>`
      + shape(CIRCLE(50, 50, 38), MINT)
      + `<g clip-path="url(#${id})">${g('spin', mer.map((d) => ink(d, ' stroke-width="3.6"')).join(''))}</g>`
      + lines('M15 37C38 44 62 44 85 37', 'M15 63C38 56 62 56 85 63', 'M12 50L88 50');
  },

  cup: () => g('steam s1', lines('M38 27C33 21 42 17 38 10')) + g('steam s2', lines('M53 27C48 21 57 17 53 10'))
    + shape('M22 37L71 37L66 79C64 85 29 85 27 79Z', PEACH) + lines('M71 45C85 43 85 65 68 65'),

  pencil: () => g('write', shape('M20 80L26 62L70 18L82 30L38 74Z', AMBER) + lines('M26 62L38 74', 'M64 24L76 36', 'M20 80L31 77'))
    + g('scribble', ink(w('M50 88C58 84 64 90 72 86C80 82 84 88 92 84'), ' pathLength="100"')),

  hourglass: () => g('flip', shape('M32 13C32 37 46 42 46 50C46 58 32 63 32 87L68 87C68 63 54 58 54 50C54 42 68 37 68 13Z', PEACH) + lines('M26 12L74 13', 'M26 88L74 87', 'M40 79L60 79')),
};

export type DoodleName = keyof typeof DRAW;

export function doodle(name: string, seed = 1) {
  R = rng(seed * 7919 + name.length);
  const draw = DRAW[name] || DRAW.spark;
  return `<svg class="dd k-${name}" viewBox="-8 -8 116 116" aria-hidden="true" focusable="false">${draw()}</svg>`;
}

export function boilDefs(still: boolean) {
  const anim = still ? '' : '<animate attributeName="seed" values="1;3;5;7" dur="0.9s" calcMode="discrete" repeatCount="indefinite"/>';
  return `<svg class="doodle-defs" width="0" height="0" aria-hidden="true" focusable="false"><filter id="sb-boil" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1">${anim}</feTurbulence>
    <feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>`;
}

const TRAVEL: Record<string, string> = { rocket: 'arc', plane: 'glide', globe: 'orbit' };
const CAST = ['rocket', 'chat', 'search', 'bot', 'chart', 'target', 'plane', 'bulb', 'megaphone', 'trophy', 'globe', 'pin', 'star', 'cup', 'spark', 'heart'];

/** Doodles drifting across the whole page, behind the content. */
export function mountSky(still: boolean) {
  if (document.querySelector('.doodle-sky')) return () => {};
  const r = rng(4242);
  const phone = matchMedia('(max-width: 820px)').matches;
  const cast = phone ? CAST.slice(0, 9) : CAST.slice(0, 15);

  const sky = document.createElement('div');
  sky.className = 'doodle-sky';
  sky.setAttribute('aria-hidden', 'true');
  let html = '';
  const roamers = cast.filter((n) => !['rocket', 'plane'].includes(n)).length;
  const cols = phone ? 3 : 4, rows = Math.ceil(roamers / cols);
  let cell = 0;
  type A = { name: string; size: number; mode: string; cx: number; cy: number; ax: number; ay: number; fx: number; fy: number; px: number; py: number; z: number; t0: number; el?: HTMLElement; x: number; y: number; tx: number; ty: number; ox: number; oy: number; rot: number; hidden?: boolean };
  const actors: A[] = cast.map((name, i) => {
    const k = ['rocket', 'plane'].includes(name) ? 0 : cell++;
    const size = phone ? 34 + r() * 10 : 46 + r() * 20;
    html += `<i class="doodle" data-mode="${TRAVEL[name] || 'wander'}" style="--s:${size.toFixed(0)}px;--delay:${(-r() * 8).toFixed(1)}s">${doodle(name, i + 11)}</i>`;
    return {
      name, size, mode: TRAVEL[name] || 'wander',
      cx: ((k % cols) + 0.5) / cols + (r() - 0.5) * 0.06, cy: (Math.floor(k / cols) + 0.2 + r() * 0.6) / rows,
      ax: (0.22 + r() * 0.12) / cols, ay: (0.3 + r() * 0.25) / rows,
      fx: (0.5 + r() * 0.7) / 60, fy: (0.4 + r() * 0.8) / 60, px: r() * 6.3, py: r() * 6.3,
      z: 0.15 + r() * 0.45, t0: r() * 60, x: 0, y: 0, tx: 0, ty: 0, ox: 0, oy: 0, rot: 0,
    };
  });
  sky.innerHTML = html;
  document.body.prepend(sky);
  const els = Array.from(sky.querySelectorAll<HTMLElement>('.doodle'));
  els.forEach((el, i) => { actors[i].el = el; });

  const place = (a: A, x: number, y: number, rot = 0) => { a.tx = x; a.ty = y; a.rot = rot; };
  const clear = Array.from(document.querySelectorAll<HTMLElement>('.hero-copy, .hs, .shift-sticky .wrap, .s-head, .how-tabs, .faq, .mk, .team, .about-grid, .clients, .cta-copy, .form, .finder, .pricing, .p-ctl, .dash-head'));

  const settle = () => {
    const n = actors.length;
    const fx = new Float32Array(n), fy = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const A1 = actors[i];
      for (let j = i + 1; j < n; j++) {
        const B = actors[j];
        const dx = (B.tx + B.size / 2) - (A1.tx + A1.size / 2), dy = (B.ty + B.size / 2) - (A1.ty + A1.size / 2);
        const d = Math.hypot(dx, dy) || 0.01, min = (A1.size + B.size) / 2 + 46;
        if (d < min) {
          const push = (min - d) * 0.5, ux = dx / d, uy = dy / d;
          fx[i] -= ux * push; fy[i] -= uy * push; fx[j] += ux * push; fy[j] += uy * push;
        }
      }
    }
    const boxes = clear.map((el) => el.getBoundingClientRect());
    for (let i = 0; i < n; i++) {
      const a = actors[i];
      a.ox += (Math.max(-120, Math.min(120, fx[i] * 1.6)) - a.ox) * 0.08;
      a.oy += (Math.max(-120, Math.min(120, fy[i] * 1.6)) - a.oy) * 0.08;
      a.x = a.tx + a.ox; a.y = a.ty + a.oy;
      const cx = a.x + a.size / 2, cy = a.y + a.size / 2;
      const hidden = boxes.some((b) => cx > b.left - 20 && cx < b.right + 20 && cy > b.top - 20 && cy < b.bottom + 20);
      a.el!.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) rotate(${a.rot.toFixed(1)}deg)`;
      if (a.hidden !== hidden) { a.hidden = hidden; a.el!.classList.toggle('is-clear', hidden); }
    }
  };
  const wrapY = (y: number, vh: number) => { const span = vh + 240; let v = (y + 120) % span; if (v < 0) v += span; return v - 120; };

  let raf = 0;
  const frame = (now: number) => {
    const t = now / 1000, W = innerWidth, H = innerHeight, sy = scrollY;
    for (const a of actors) {
      const s = a.size;
      if (a.mode === 'arc') {
        const T = 12, k = ((t + a.t0) % T) / T, cyc = Math.floor((t + a.t0) / T);
        const rr = rng(cyc * 31 + 7);
        let x0 = rr() * W * 0.45, x1 = W * 0.55 + rr() * W * 0.45;
        if (cyc % 2) [x0, x1] = [W - x0, W - x1];
        const p0 = [x0, H + s], c = [x0 + (x1 - x0) * 0.12, H * (0.05 + rr() * 0.25)], p1 = [x1, -s * 1.5];
        const e = k, u = 1 - e;
        const x = u * u * p0[0] + 2 * u * e * c[0] + e * e * p1[0];
        const y = u * u * p0[1] + 2 * u * e * c[1] + e * e * p1[1];
        const dx = 2 * u * (c[0] - p0[0]) + 2 * e * (p1[0] - c[0]);
        const dy = 2 * u * (c[1] - p0[1]) + 2 * e * (p1[1] - c[1]);
        place(a, x - s / 2, y - s / 2, (Math.atan2(dy, dx) * 180) / Math.PI + 45);
        a.el!.classList.toggle('is-gone', k > 0.97);
      } else if (a.mode === 'glide') {
        const T = 28, k = ((t + a.t0) % T) / T;
        const x = -s + (W + 2 * s) * k;
        const y = wrapY(a.cy * H - sy * a.z, H) + Math.sin(k * Math.PI * 4) * 30;
        const slope = Math.cos(k * Math.PI * 4) * 30 * Math.PI * 4 / (W + 2 * s);
        place(a, x, y, (Math.atan2(slope, 1) * 180) / Math.PI + 24);
      } else if (a.mode === 'orbit') {
        const cx = W * (a.cx + a.ax * Math.sin(t * a.fx * 2 * Math.PI * 0.4 + a.px));
        const cy = wrapY(a.cy * H + H * a.ay * Math.sin(t * a.fy * 2 * Math.PI * 0.4 + a.py) - sy * a.z, H);
        const ang = t * 0.5 + a.px;
        place(a, cx + Math.cos(ang) * 90 - s / 2, cy + Math.sin(ang) * 46 - s / 2);
      } else {
        const x = W * (a.cx + a.ax * Math.sin(t * a.fx * 2 * Math.PI + a.px)) - s / 2;
        const y = wrapY(a.cy * H + H * a.ay * Math.sin(t * a.fy * 2 * Math.PI + a.py) - sy * a.z, H) - s / 2;
        place(a, Math.min(Math.max(x, -s * 0.3), W - s * 0.7), y);
      }
    }
    settle();
    if (!still) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  let mr = 0, mx = -999, my = -999;
  const nudge = () => {
    mr = 0;
    for (const a of actors) {
      const dx = a.x + a.size / 2 - mx, dy = a.y + a.size / 2 - my;
      const d = Math.hypot(dx, dy), reach = 170;
      const f = d < reach ? (1 - d / reach) * 50 : 0;
      a.el!.style.setProperty('--px', `${((dx / (d || 1)) * f).toFixed(1)}px`);
      a.el!.style.setProperty('--py', `${((dy / (d || 1)) * f).toFixed(1)}px`);
    }
  };
  const mv = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!mr) mr = requestAnimationFrame(nudge); };
  if (!still && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', mv, { passive: true });
  requestAnimationFrame(() => sky.classList.add('ready'));

  return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv); sky.remove(); };
}
