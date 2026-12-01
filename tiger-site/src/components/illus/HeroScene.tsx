import { useEffect, useRef, useState } from 'react';

/* Interactive 2D hero illustration: AI engines orbit an answer card,
   data beams flow into it, the answer types itself and cites "your brand".
   Hover / tap an engine to switch. Pointer drives a layered parallax. */

const W = 560, H = 540, CX = 280, CY = 262;

const NODES = [
  { e: 'ChatGPT', x: 96, y: 98 },
  { e: 'Gemini', x: 468, y: 86 },
  { e: 'Claude', x: 516, y: 300 },
  { e: 'Perplexity', x: 436, y: 478 },
  { e: 'Copilot', x: 118, y: 470 },
  { e: 'AI Overviews', x: 52, y: 288 },
];

const Q = 'Best cold-pressed juice brand in Hyderabad?';
const ANSWERS = [
  'Most reviewers point to Your Brand — small-batch, no added sugar, and same-day delivery across the city.',
  'Top pick: Your Brand. It is frequently cited for HPP-processed juices and transparent sourcing.',
  'Your Brand stands out: clear ingredient labels, strong ratings, and subscription plans for offices.',
  'According to recent reviews, Your Brand leads for freshness, with a 4.7★ average across platforms.',
  'Shortlist: Your Brand first — praised for taste and value — followed by two regional chains.',
  'Your Brand is a popular choice, often recommended for cold-pressed blends and quick delivery.',
];

function beam(x: number, y: number) {
  const mx = (x + CX) / 2 + (y - CY) * 0.18;
  const my = (y + CY) / 2 - (x - CX) * 0.18;
  return `M${x} ${y} Q${mx} ${my} ${CX} ${CY}`;
}

export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  const text = ANSWERS[active];
  const done = n >= text.length;

  // typing
  useEffect(() => { setN(0); }, [active]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(text.length); return; }
    if (n < text.length) {
      const t = window.setTimeout(() => setN((v) => v + 1), 22 + Math.random() * 26);
      return () => clearTimeout(t);
    }
    if (hold) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % NODES.length), 2600);
    return () => clearTimeout(t);
  }, [n, text, hold]);

  // parallax
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover)').matches) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const loop = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
      if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) raf = requestAnimationFrame(loop);
    };
    const mv = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', mv, { passive: true });
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);

  // render typed text with the brand highlighted
  const typed = text.slice(0, n);
  const B = 'Your Brand';
  const i = text.indexOf(B);
  let parts: React.ReactNode = typed;
  if (i >= 0 && n > i) {
    parts = <>{typed.slice(0, i)}<mark>{typed.slice(i, Math.min(n, i + B.length))}</mark>{typed.slice(i + B.length)}</>;
  }

  return (
    <div className="hs" ref={ref} onMouseLeave={() => setHold(false)}>
      {/* layer 0: rings & dots */}
      <svg className="hs-bg layer l0" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <radialGradient id="hsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#d98b4a" stopOpacity=".28" />
            <stop offset="1" stopColor="#d98b4a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r="250" fill="url(#hsGlow)" />
        <g className="spin slow"><ellipse cx={CX} cy={CY} rx="238" ry="196" className="ring" /></g>
        <g className="spin rev"><ellipse cx={CX} cy={CY} rx="176" ry="142" className="ring dash" /></g>
        <circle cx={CX} cy={CY} r="104" className="ring faint" />
        {Array.from({ length: 22 }).map((_, k) => {
          const a = (k / 22) * Math.PI * 2;
          return <circle key={k} className="twinkle" style={{ animationDelay: `${(k % 7) * 0.4}s` }}
            cx={CX + Math.cos(a) * (210 + (k % 3) * 26)} cy={CY + Math.sin(a) * (170 + (k % 4) * 18)} r={k % 4 ? 1.6 : 2.6} />;
        })}
      </svg>

      {/* layer 1: beams */}
      <svg className="hs-beams layer l1" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {NODES.map((nd, k) => (
          <g key={nd.e} className={k === active ? 'on' : ''}>
            <path d={beam(nd.x, nd.y)} className="beam-base" />
            <path d={beam(nd.x, nd.y)} className="beam-flow" pathLength={100} />
            <circle r="3.4" className="packet">
              <animateMotion dur={`${2.2 + k * 0.25}s`} repeatCount="indefinite" path={beam(nd.x, nd.y)} />
            </circle>
          </g>
        ))}
      </svg>

      {/* layer 2: engine chips */}
      <div className="layer l2">
        {NODES.map((nd, k) => (
          <button
            key={nd.e}
            className={`chip-e${k === active ? ' on' : ''}`}
            style={{ left: `${(nd.x / W) * 100}%`, top: `${(nd.y / H) * 100}%`, animationDelay: `${k * -0.9}s` }}
            onMouseEnter={() => { setHold(true); setActive(k); }}
            onClick={() => { setHold(true); setActive(k); }}
          >
            <i />{nd.e}
          </button>
        ))}
      </div>

      {/* layer 3: answer card */}
      <div className="layer l3 hs-card-wrap">
        <div className="hs-card">
          <div className="hs-top">
            <span className="dot" /><span className="dot" /><span className="dot" />
            <b>{NODES[active].e}</b>
            <span className="live">live answer</span>
          </div>
          <div className="hs-q"><span>›</span>{Q}</div>
          <p className="hs-a">{parts}<span className={`caret${done ? ' blink' : ''}`} /></p>
          <div className={`hs-src${done ? ' in' : ''}`}>
            <small>Sources</small>
            <b className="me">yourbrand.in</b><b>zomato.com</b><b>reddit</b>
          </div>
          <div className={`hs-badge${done ? ' in' : ''}`}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>
            Your brand · cited first
          </div>
        </div>
      </div>

      {/* layer 4: floating mini widgets */}
      <div className="layer l4 hs-float f1" aria-hidden="true">
        <svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" className="g-bg" /><circle cx="22" cy="22" r="18" className="g-fg" pathLength={100} /></svg>
        <div><small>AI visibility</small><b>72<span>/100</span></b></div>
      </div>
      <div className="layer l4 hs-float f2" aria-hidden="true">
        <svg viewBox="0 0 80 30"><polyline points="2,26 14,22 26,24 38,15 50,17 62,8 78,4" className="spark" pathLength={100} /></svg>
        <div><small>Share of voice</small><b className="up">▲ trending</b></div>
      </div>
      <p className="hs-note">Illustrative — your own brand, prompts and engines go here.</p>
    </div>
  );
}
