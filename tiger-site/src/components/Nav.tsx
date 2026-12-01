import { useState } from 'react';
import { Logo } from './illus/Logo';

const LINKS = [
  ['#how', 'How it works'],
  ['#platform', 'Platform'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
  ['#about', 'About'],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap nav-in">
        <a href="#top" className="brand" aria-label="SherrByte — home" onClick={() => setOpen(false)}>
          <Logo />
          <span>SherrByte</span>
          <span className="sb">GEO</span>
        </a>
        <nav className="links" aria-label="Primary">
          {LINKS.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>
          ))}
        </nav>
        <a href="#pricing" className="nav-cta">Free audit</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i /><i />
        </button>
      </div>
    </header>
  );
}
