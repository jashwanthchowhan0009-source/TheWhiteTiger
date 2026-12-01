import { HeroScene } from '../illus/HeroScene';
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
