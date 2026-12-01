import { useState } from 'react';
import { CtaArt } from '../illus/CtaArt';
import { Logo } from '../illus/Logo';
import { MAIL, TEAM, CLIENTS, mailto } from '../../data';
import { Doodle } from '../illus/Doodle';

export function Contact() {
  const [f, setF] = useState({ name: '', site: '', need: 'Free AI audit' });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = mailto(`SherrByte — ${f.need}`, `Name: ${f.name}\nWebsite / brand: ${f.site}\nInterested in: ${f.need}\n\nPhone: `);
  };

  return (
    <>
      <section id="contact" className="scene cta">
        <div className="wrap cta-grid">
          <div className="cta-art reveal">
            <CtaArt />
          </div>
          <div className="cta-copy">
            <span className="eyebrow reveal">Get started</span>
            <h2 className="reveal">Find out what AI says about <em>you</em> — free.</h2>
            <p className="lead reveal">Share your brand. Within 48 hours you get a visibility score across ChatGPT, Gemini and Perplexity, plus the three fixes that matter most.</p>
            <form className="form reveal" onSubmit={send}>
              <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
              <input required placeholder="Website or brand name" value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} />
              <select value={f.need} onChange={(e) => setF({ ...f, need: e.target.value })} aria-label="What do you need">
                <option>Free AI audit</option>
                <option>Platform plan</option>
                <option>Managed GEO (SBBS)</option>
                <option>Enterprise / agency</option>
              </select>
              <button className="btn primary" type="submit">Request audit <span className="arr">→</span></button>
            </form>
            <p className="form-alt reveal">Or email <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          </div>
        </div>
      </section>

      <section id="about" className="scene tinted">
        <div className="wrap">
          <div className="about-grid">
            <div className="s-head reveal">
              <span className="eyebrow">About us</span>
              <h2>Small team. <em>Best at what we do.</em></h2>
              <p className="sec-lead">
                SherrByte GEO is built by SherrByte Pvt. Ltd. — engineers who build AI systems for a living, not a
                marketing agency that discovered ChatGPT last year. We write the code that queries the engines,
                scores the answers and ships the fixes, so every rupee you spend is backed by people who understand
                how these models actually read the web.
              </p>
              <div className="co-card">
                <img src="/logo.png" alt="SherrByte Pvt. Ltd. logo" />
                <div>
                  <b>SherrByte Pvt. Ltd.</b>
                  <span>AI & data intelligence · Anantapur, India</span>
                  <span>Supported by RTIH Anantapur</span>
                </div>
              </div>
            </div>
            <div className="team">
              {TEAM.map((m, k) => (
                <article className="member reveal" key={m.n}>
                  <div className="m-top">
                    {m.img
                      ? <img className="m-photo" src={m.img} alt={m.n} loading="lazy" />
                      : <div className="m-photo av">{m.i}</div>}
                    <Doodle name={k ? 'bot' : 'rocket'} seed={k + 41} className="m-dd" />
                  </div>
                  <div className="m-n">{m.n}</div>
                  <div className="m-r">{m.r}</div>
                  <div className="m-edu">{m.edu}</div>
                  <p className="m-bio">{m.bio}</p>
                  <div className="m-tags">{m.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
          <div className="clients reveal">
            <span>Sites we’ve built</span>
            {CLIENTS.map((c) => (
              <a key={c.d} href={c.u} target="_blank" rel="noopener">{c.n} <small>{c.d} ↗</small></a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <a href="#top" className="brand"><Logo size={44} /><span>SherrByte</span><span className="sb">GEO</span></a>
              <p>Generative Engine Optimization as SaaS — making brands the answer AI gives.</p>
              <div className="foot-legal"><b>SherrByte Pvt. Ltd.</b><br />a <span className="tw">thewhitetiger</span> company</div>
            </div>
            <div className="foot-col">
              <h5>Platform</h5>
              <a href="#how">How it works</a><a href="#platform">Features</a><a href="#pricing">Pricing</a>
            </div>
            <div className="foot-col">
              <h5>Company</h5>
              <a href="#about">About us</a><a href="#contact">Contact</a><a href={mailto('Careers at SherrByte')}>Careers</a><a href={mailto('Partner with SBBS')}>Partners</a>
            </div>
            <div className="foot-col">
              <h5>Get started</h5>
              <a href="#contact">Free audit</a><a href={mailto('SherrByte — Book a demo')}>Book a demo</a><a href="#faq">FAQ</a>
            </div>
          </div>
          <div className="foot-note">
            <span>© 2026 SherrByte Pvt. Ltd. · thewhitetiger</span>
            <span>Anantapur, Andhra Pradesh · India</span>
          </div>
        </div>
      </footer>
    </>
  );
}
