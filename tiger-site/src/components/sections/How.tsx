import { useEffect, useState } from 'react';
import { Doodle } from '../illus/Doodle';

const STEPS = [
  { n: '01', d: 'search', t: 'Audit', s: 'We ask every major AI engine the questions your buyers ask — and capture who gets named, quoted and linked.' },
  { n: '02', d: 'pencil', t: 'Optimize', s: 'We fix the facts, structure, schema and third-party sources the models read, so the next answer includes you.' },
  { n: '03', d: 'chart', t: 'Track', s: 'Daily runs score your share of voice against competitors, with alerts the moment an answer about you changes.' },
];
const DUR = 6000;

function AuditScene() {
  return (
    <svg viewBox="0 0 420 300" className="scn scn-audit">
      <rect x="40" y="30" width="300" height="230" rx="16" className="paper" />
      <rect x="62" y="56" width="180" height="14" rx="7" className="q" />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} x="62" y={94 + k * 30} width={[250, 210, 236, 160, 224][k]} height="10" rx="5"
          className={`ln${k === 2 ? ' hit' : ''}`} style={{ animationDelay: `${k * 0.18}s` }} />
      ))}
      <g className="lens">
        <circle cx="0" cy="0" r="38" className="glass" />
        <line x1="27" y1="27" x2="58" y2="58" className="handle" />
      </g>
      <g className="tally">
        <rect x="282" y="196" width="118" height="60" rx="12" className="tag" />
        <text x="298" y="220" className="t-s">mentioned in</text>
        <text x="298" y="244" className="t-b">2 of 7 engines</text>
      </g>
    </svg>
  );
}

function OptimizeScene() {
  const blocks = [
    { y: 70, w: 200, l: '{ schema }' },
    { y: 112, w: 230, l: 'FAQ answers' },
    { y: 154, w: 180, l: 'Citable facts' },
    { y: 196, w: 214, l: 'Source mentions' },
  ];
  return (
    <svg viewBox="0 0 420 300" className="scn scn-opt">
      <rect x="70" y="30" width="280" height="240" rx="16" className="paper" />
      <rect x="92" y="44" width="120" height="12" rx="6" className="q" />
      {blocks.map((b, k) => (
        <g key={b.l} className="blk" style={{ animationDelay: `${0.25 + k * 0.45}s` }}>
          <rect x="92" y={b.y} width={b.w} height="30" rx="8" />
          <text x="106" y={b.y + 20}>{b.l}</text>
          <path className="ok" d={`M${92 + b.w + 12} ${b.y + 15} l6 6 l11 -12`} style={{ animationDelay: `${0.75 + k * 0.45}s` }} />
        </g>
      ))}
      <g className="gear"><circle r="16" /><circle r="6" className="hole" /></g>
    </svg>
  );
}

function TrackScene() {
  return (
    <svg viewBox="0 0 420 300" className="scn scn-track">
      <rect x="30" y="30" width="360" height="240" rx="16" className="paper" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1="60" x2="364" y1={80 + k * 44} y2={80 + k * 44} className="grid" />)}
      <path d="M60 232 L110 220 L160 224 L210 186 L260 172 L310 128 L364 92 L364 232 Z" className="area" />
      <path d="M60 232 L110 220 L160 224 L210 186 L260 172 L310 128 L364 92" className="line me" pathLength={100} />
      <path d="M60 196 L110 190 L160 200 L210 196 L260 204 L310 198 L364 206" className="line comp" pathLength={100} />
      <circle cx="364" cy="92" r="7" className="tip" />
      <g className="flag"><rect x="270" y="46" width="94" height="28" rx="8" /><text x="282" y="65">▲ you</text></g>
    </svg>
  );
}

const SCENES = [AuditScene, OptimizeScene, TrackScene];

export function How() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % 3), DUR);
    return () => clearTimeout(t);
  }, [i, paused]);
  const Scene = SCENES[i];

  return (
    <section id="how" className="scene">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow">How GEO works</span>
          <h2>Audit. Optimize. <em>Track.</em> Repeat.</h2>
          <p className="sec-lead">A continuous loop that turns AI answers into a channel you can actually manage.</p>
        </div>
        <div className="how reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="how-tabs" role="tablist">
            {STEPS.map((s, k) => (
              <button key={s.t} role="tab" aria-selected={k === i} className={`how-tab${k === i ? ' on' : ''}`} onClick={() => setI(k)}>
                <span className="n"><Doodle name={s.d} seed={k + 5} className="how-dd" /><small>{s.n}</small></span>
                <span className="tt"><b>{s.t}</b><small>{s.s}</small></span>
                <span className="prog"><i key={`${i}-${paused}`} style={{ animationDuration: `${DUR}ms`, animationPlayState: paused ? 'paused' : 'running' }} /></span>
              </button>
            ))}
          </div>
          <div className="how-stage" key={i}><Scene /></div>
        </div>
      </div>
    </section>
  );
}
