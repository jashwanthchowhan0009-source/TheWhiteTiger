import { useEffect, useRef, useState } from 'react';
import { Doodle } from '../illus/Doodle';

const CAPS = [
  { t: 'AI visibility audit', s: 'See exactly how ChatGPT, Gemini, Perplexity & co. describe you — prompt by prompt.', icon: 'search' },
  { t: 'Answer-ready content', s: 'Playbooks for the structure, facts and citations the models reward, page by page.', icon: 'pencil' },
  { t: 'Share of voice', s: 'Benchmark your mentions and rank against every competitor, on every engine.', icon: 'chart' },
  { t: 'Change alerts', s: 'WhatsApp & email the moment an answer about you — or a rival — shifts.', icon: 'megaphone' },
  { t: 'Dashboard + API', s: 'One clean surface for your team, and clean data for your BI and CRM.', icon: 'bot' },
  { t: 'Sourced & verifiable', s: 'Every score links to the exact prompt, answer and source behind it.', icon: 'target' },
];

/* illustrative dashboard data */
const DATA: Record<string, Array<[string, number, number]>> = {
  'All engines': [['Your brand', 21, 64], ['Competitor A', 44, 38], ['Competitor B', 29, 24], ['Competitor C', 18, 15]],
  ChatGPT: [['Your brand', 18, 70], ['Competitor A', 51, 36], ['Competitor B', 26, 22], ['Competitor C', 15, 12]],
  Gemini: [['Your brand', 25, 58], ['Competitor A', 40, 41], ['Competitor B', 33, 27], ['Competitor C', 20, 19]],
  Perplexity: [['Your brand', 22, 66], ['Competitor A', 38, 35], ['Competitor B', 30, 25], ['Competitor C', 17, 14]],
};

export function Platform() {
  const [eng, setEng] = useState('All engines');
  const [after, setAfter] = useState(true);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);

  const rows = DATA[eng];
  return (
    <section id="platform" className="scene tinted">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow">The platform</span>
          <h2>Everything you need to <em>own the answer</em>.</h2>
        </div>
        <div className="grid-3">
          {CAPS.map((c) => (
            <div className="card reveal" key={c.t}>
              <Doodle name={c.icon} seed={c.t.length} className="ic" />
              <h3>{c.t}</h3>
              <p>{c.s}</p>
            </div>
          ))}
        </div>

        <div className="dash reveal" ref={ref}>
          <div className="dash-head">
            <div>
              <span className="eyebrow">Inside the dashboard</span>
              <h3>Share of voice in AI answers</h3>
            </div>
            <div className="seg" role="group" aria-label="Before or after GEO">
              <button className={!after ? 'on' : ''} onClick={() => setAfter(false)}>Before GEO</button>
              <button className={after ? 'on' : ''} onClick={() => setAfter(true)}>After 90 days</button>
            </div>
          </div>
          <div className="dash-tabs">
            {Object.keys(DATA).map((k) => (
              <button key={k} className={k === eng ? 'on' : ''} onClick={() => setEng(k)}>{k}</button>
            ))}
          </div>
          <div className="sov">
            {rows.map(([lbl, b, a], k) => {
              const v = seen ? (after ? a : b) : 0;
              return (
                <div className={`sov-row${k === 0 ? ' me' : ''}`} key={lbl}>
                  <span className="lbl">{lbl}</span>
                  <div className="sov-track"><div className="sov-fill" style={{ width: `${v}%` }} /></div>
                  <span className="sov-pct">{v}%</span>
                </div>
              );
            })}
          </div>
          <p className="dash-note">Illustrative example — % of tracked prompts where each brand is mentioned.</p>
        </div>
      </div>
    </section>
  );
}
