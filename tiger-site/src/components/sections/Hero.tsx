import { HeroScene } from '../illus/HeroScene';
import { Doodle } from '../illus/Doodle';
import { ENGINES } from '../../data';

const WORDS = ['named', 'quoted', 'recommended', 'cited'];

export function Hero() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero-dots" aria-hidden="true" />
        <div className="blob b1" aria-hidden="true" />
        <div className="blob b2" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-pill reveal"><i className="pulse" /> Generative Engine Optimization · India</span>
            <h1 className="reveal">
              Get your brand
              <span className="rotator" aria-label="named, quoted, recommended, cited">
                {WORDS.map((w, k) => <em key={w} style={{ animationDelay: `${k * 2.4}s` }}>{w}</em>)}
                <svg className="underline" viewBox="0 0 320 24" aria-hidden="true"><path d="M4 16C70 4 140 22 210 10C250 4 290 12 316 8" pathLength={100} /></svg>
              </span>
              by AI.
            </h1>
            <p className="lead reveal">
              Buyers now ask ChatGPT, Gemini and Perplexity before they ever Google. SherrByte tracks
              what those engines say about you — and fixes it until they recommend you.
            </p>
            <div className="hero-actions reveal">
              <a href="#pricing" className="btn primary">Get a free AI audit <span className="arr">→</span></a>
              <a href="#how" className="btn ghost">See how it works</a>
            </div>
            <div className="hero-proof reveal">
              <span><b>7</b>AI engines tracked</span>
              <span><b>₹2,999</b>plans from / month</span>
              <span><b>₹0</b>to get your first audit</span>
            </div>
          </div>
          <div className="reveal hero-art">
            <div className="hint" aria-hidden="true">
              <span>tap an engine</span>
              <svg viewBox="0 0 90 60"><path d="M6 8C30 4 58 14 66 44" pathLength={100} /><path d="M54 38L66 46L74 32" pathLength={100} /></svg>
            </div>
            <Doodle name="spark" seed={9} className="hero-dd d1" />
            <Doodle name="star" seed={10} className="hero-dd d2" />
            <HeroScene />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-in">
          {[0, 1, 2].map((k) => ENGINES.map((e) => <span key={`${k}-${e}`}>{e}</span>))}
        </div>
      </div>
    </>
  );
}
