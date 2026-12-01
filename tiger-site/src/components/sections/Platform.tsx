import { useEffect, useRef, useState } from 'react';

const I = {
  eye: <svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" className="fill-a" /></svg>,
  spark: <svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>,
  chart: <svg viewBox="0 0 24 24"><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" className="draw" /></svg>,
  bolt: <svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>,
  grid: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" className="fill-a" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" className="draw" /></svg>,
};

const CAPS = [
  { t: 'AI visibility audit', s: 'See exactly how ChatGPT, Gemini, Perplexity & co. describe you — prompt by prompt.', icon: I.eye },
  { t: 'Answer-ready content', s: 'Playbooks for the structure, facts and citations the models reward, page by page.', icon: I.spark },
  { t: 'Share of voice', s: 'Benchmark your mentions and rank against every competitor, on every engine.', icon: I.chart },
  { t: 'Change alerts', s: 'WhatsApp & email the moment an answer about you — or a rival — shifts.', icon: I.bolt },
  { t: 'Dashboard + API', s: 'One clean surface for your team, and clean data for your BI and CRM.', icon: I.grid },
  { t: 'Sourced & verifiable', s: 'Every score links to the exact prompt, answer and source behind it.', icon: I.shield },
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
              <span className="ic">{c.icon}</span>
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
