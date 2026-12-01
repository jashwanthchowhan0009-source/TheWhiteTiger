import { useMemo, useState } from 'react';
import { PLANS, MANAGED, PROMPT_PACK, MARKET, inr, mailto } from '../../data';

function Price({ v, annual }: { v: number; annual: boolean }) {
  if (v === 0) return <div className="tier-price"><b>₹0</b><span>one-time</span></div>;
  const m = annual ? Math.round((v * 10) / 12) : v;
  return (
    <div className="tier-price">
      <b key={`${v}-${annual}`} className="flip">{inr(m)}</b><span>/mo</span>
      {annual && <s>{inr(v)}</s>}
    </div>
  );
}

function Finder() {
  const [brands, setBrands] = useState(2);
  const [prompts, setPrompts] = useState(80);
  const [engines, setEngines] = useState(5);
  const [daily, setDaily] = useState(true);
  const [managed, setManaged] = useState(false);

  const r = useMemo(() => {
    if (managed) {
      const big = brands > 3 || prompts > 100 || engines > 5;
      const m = brands > 10 ? MANAGED[3] : big ? MANAGED[2] : MANAGED[1];
      return { name: m.name, price: m.price!, packs: 0, note: m.id === 'ent' ? 'starting retainer · custom scope' : 'platform included · 3-month minimum', custom: m.id === 'ent' };
    }
    if (brands > 10) return { name: 'Enterprise', price: 0, packs: 0, note: 'custom quote within 24 hours', custom: true };
    let best: { name: string; price: number; packs: number } | null = null;
    for (const p of PLANS.slice(1)) {
      const L = p.limits;
      if (brands > L.brands || engines > L.engines || (daily && !L.daily)) continue;
      const packs = Math.max(0, Math.ceil((prompts - L.prompts) / PROMPT_PACK.size));
      const price = p.monthly! + packs * PROMPT_PACK.price;
      if (!best || price < best.price) best = { name: p.name, price, packs };
    }
    if (!best) return { name: 'Enterprise', price: 0, packs: 0, note: 'custom quote within 24 hours', custom: true };
    return { ...best, note: best.packs ? `incl. ${best.packs} × ${PROMPT_PACK.size}-prompt add-on` : 'no add-ons needed', custom: false };
  }, [brands, prompts, engines, daily, managed]);

  const body = `Hi SherrByte team,\n\nPlan finder result: ${r.name}${r.custom ? '' : ` (${inr(r.price)}/mo + GST)`}\nBrands: ${brands}\nPrompts: ${prompts}\nEngines: ${engines}\nFrequency: ${daily ? 'daily' : 'weekly'}\nDone-for-you: ${managed ? 'yes' : 'no'}\n\nMy website: \nPhone: `;

  return (
    <div className="finder reveal">
      <div className="finder-in">
        <div className="finder-ctl">
          <span className="eyebrow">Plan finder</span>
          <h3>Tell us your scope — we’ll price it.</h3>
          <label className="rng">
            <span>Brands to track <b>{brands}</b></span>
            <input type="range" min={1} max={15} value={brands} onChange={(e) => setBrands(+e.target.value)} />
          </label>
          <label className="rng">
            <span>Buyer prompts tracked <b>{prompts}</b></span>
            <input type="range" min={10} max={500} step={10} value={prompts} onChange={(e) => setPrompts(+e.target.value)} />
          </label>
          <label className="rng">
            <span>AI engines <b>{engines} of 7</b></span>
            <input type="range" min={3} max={7} value={engines} onChange={(e) => setEngines(+e.target.value)} />
          </label>
          <div className="toggles">
            <button className={`tg${daily ? ' on' : ''}`} onClick={() => setDaily((v) => !v)}><i />Daily tracking</button>
            <button className={`tg${managed ? ' on' : ''}`} onClick={() => setManaged((v) => !v)}><i />Done-for-you (managed)</button>
          </div>
        </div>
        <div className="finder-out">
          <small>Recommended</small>
          <div className="fo-name" key={r.name}>{r.name}</div>
          <div className="fo-price">
            {r.custom && r.price === 0 ? <b>Custom</b> : <><b key={r.price} className="flip">{inr(r.price)}</b><span>/mo{r.custom ? '+' : ''}</span></>}
          </div>
          <p>{r.note}<br />+ 18% GST</p>
          <a className="btn primary" href={mailto(`SherrByte — ${r.name} enquiry`, body)}>Send me this plan <span className="arr">→</span></a>
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const [tab, setTab] = useState<'platform' | 'managed'>('platform');
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="scene">
      <div className="wrap">
        <div className="s-head reveal center">
          <span className="eyebrow">Pricing</span>
          <h2>Fair, Indian-market pricing. <em>Built to pay back.</em></h2>
          <p className="sec-lead">Self-serve the platform, or let our SBBS team run GEO for you end to end. In rupees, with a GST invoice.</p>
        </div>

        <div className="p-ctl reveal">
          <div className="seg big" role="tablist">
            <button role="tab" aria-selected={tab === 'platform'} className={tab === 'platform' ? 'on' : ''} onClick={() => setTab('platform')}>Platform · SaaS</button>
            <button role="tab" aria-selected={tab === 'managed'} className={tab === 'managed' ? 'on' : ''} onClick={() => setTab('managed')}>Managed GEO · SBBS</button>
          </div>
          {tab === 'platform' && (
            <button className={`bill${annual ? ' on' : ''}`} onClick={() => setAnnual((v) => !v)} aria-pressed={annual}>
              <span>Monthly</span><i /><span>Yearly <em>2 months free</em></span>
            </button>
          )}
        </div>

        {tab === 'platform' ? (
          <div className="pricing p4" key="p">
            {PLANS.map((p, k) => (
              <div className={`tier pop${p.badge ? ' featured' : ''}`} key={p.id} style={{ animationDelay: `${k * 70}ms` }}>
                {p.badge && <span className="tier-badge">{p.badge}</span>}
                <h3>{p.name}</h3>
                <Price v={p.monthly!} annual={annual} />
                <p className="tier-note">{p.tagline}</p>
                <ul className="tier-feats">{p.feats.map((f) => <li key={f}>{f}</li>)}</ul>
                <a href={mailto(`SherrByte — ${p.name}`, `Hi, I'd like to start the ${p.name} plan${annual ? ' (yearly)' : ''}.\n\nBrand / website: \nPhone: `)}
                  className={`btn ${p.badge ? 'primary' : 'ghost'} tier-cta`}>{p.cta}</a>
              </div>
            ))}
          </div>
        ) : (
          <div className="pricing p4" key="m">
            {MANAGED.map((m, k) => (
              <div className={`tier pop${m.badge ? ' featured' : ''}`} key={m.id} style={{ animationDelay: `${k * 70}ms` }}>
                {m.badge && <span className="tier-badge">{m.badge}</span>}
                <h3>{m.name}</h3>
                <div className="tier-price"><b>{inr(m.price!)}</b><span>{m.unit}</span></div>
                <p className="tier-note">{m.tagline}</p>
                <ul className="tier-feats">{m.feats.map((f) => <li key={f}>{f}</li>)}</ul>
                <a href={mailto(`SherrByte SBBS — ${m.name}`, `Hi, I'm interested in ${m.name}.\n\nCompany / website: \nPhone: `)}
                  className={`btn ${m.badge ? 'primary' : 'ghost'} tier-cta`}>{m.cta}</a>
              </div>
            ))}
          </div>
        )}
        <p className="p-foot reveal">
          All prices in ₹, excluding 18% GST. Extra prompts: {inr(PROMPT_PACK.price)}/mo per {PROMPT_PACK.size}. Managed retainers: 3-month minimum.
          Need 10+ brands, SSO or SAP integration? <a href={mailto('SherrByte — Enterprise')}>Talk to sales →</a>
        </p>

        <Finder />

        <div className="market reveal">
          <div className="s-head">
            <span className="eyebrow">Priced for India</span>
            <h3>Where we sit in the market</h3>
            <p className="sec-lead">Typical monthly cost for AI-visibility work, based on published vendor and agency pricing (Q4 2026).</p>
          </div>
          <div className="mk">
            {MARKET.map((m) => (
              <div className={`mk-row${m.me ? ' me' : ''}`} key={m.who}>
                <div className="mk-l"><b>{m.who}</b><small>{m.note}</small></div>
                <div className="mk-bar"><i style={{ ['--w' as string]: `${m.w}%` }} /><span>{m.range}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
