import { useState } from 'react';
import { FAQS } from '../../data';

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scene tinted">
      <div className="wrap faq-grid">
        <div className="s-head reveal">
          <span className="eyebrow">FAQ</span>
          <h2>Straight <em>answers</em>.</h2>
          <p className="sec-lead">Anything else? Write to us — a human replies within one working day.</p>
        </div>
        <div className="faq">
          {FAQS.map((f, k) => (
            <div className={`qa reveal${open === k ? ' open' : ''}`} key={f.q}>
              <button aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
                <span>{f.q}</span><i aria-hidden="true" />
              </button>
              <div className="qa-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
