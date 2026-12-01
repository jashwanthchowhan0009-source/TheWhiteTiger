import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Nav } from './components/Nav';
import { Hero } from './components/sections/Hero';
import { Shift } from './components/sections/Shift';
import { How } from './components/sections/How';
import { Platform } from './components/sections/Platform';
import { Pricing } from './components/sections/Pricing';
import { Faq } from './components/sections/Faq';
import { Contact } from './components/sections/Contact';
import { Logo } from './components/illus/Logo';
import { boilDefs, mountSky } from './doodles';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setLoaded(true), reduce ? 100 : 900);
    const defs = document.createElement('div');
    defs.innerHTML = boilDefs(reduce);
    document.body.prepend(defs);
    const unsky = mountSky(reduce);

    // smooth scroll
    let lenis: Lenis | undefined; let raf = 0;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      const loop = (tm: number) => { lenis!.raf(tm); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href')!;
          const el = id === '#top' ? document.body : document.querySelector(id);
          if (el) { e.preventDefault(); lenis!.scrollTo(el as HTMLElement, { offset: -70 }); }
        });
      });
    }

    // progress, nav, scroll-scrub sections
    const bar = document.getElementById('progress');
    const nav = document.querySelector('.nav');
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>('[data-scrub]'));
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (bar) bar.style.transform = `scaleX(${p})`;
      nav?.classList.toggle('shrunk', h.scrollTop > 20);
      const vh = window.innerHeight;
      scrubs.forEach((s) => {
        const r = s.getBoundingClientRect();
        const total = r.height - vh;
        const v = Math.min(1, Math.max(0, -r.top / (total || 1)));
        s.style.setProperty('--p', reduce ? '1' : v.toFixed(4));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // reveal
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        const sibs = Array.from(el.parentElement?.querySelectorAll<HTMLElement>(':scope > .reveal') || []);
        el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 80}ms`;
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    if (reduce) targets.forEach((el) => el.classList.add('in'));
    else targets.forEach((el) => io.observe(el));

    // scroll-spy
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.links a'));
    const spy = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'how', 'platform', 'pricing', 'faq', 'contact', 'about'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    const shiftEl = document.querySelector('.shift'); if (shiftEl) spy.observe(shiftEl);

    // pointer spotlight + magnetic buttons (desktop)
    const offs: Array<() => void> = [];
    if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const mv = (e: PointerEvent) => {
        const el = (e.target as HTMLElement).closest<HTMLElement>('.card, .tier, .finder, .dash');
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      document.addEventListener('pointermove', mv, { passive: true });
      offs.push(() => document.removeEventListener('pointermove', mv));

      document.querySelectorAll<HTMLElement>('.btn.primary, .nav-cta').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const leave = () => { el.style.transform = ''; };
        el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
        offs.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      });
    }

    return () => {
      clearTimeout(t); cancelAnimationFrame(raf); lenis?.destroy();
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
      io.disconnect(); spy.disconnect(); offs.forEach((f) => f()); unsky(); defs.remove();
    };
  }, []);

  return (
    <>
      <div className={`loader${loaded ? ' done' : ''}`} aria-hidden={loaded}>
        <div className="loader-in"><Logo size={88} /><b>SherrByte</b><div className="bar"><i /></div></div>
      </div>
      <div id="progress" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Shift />
        <How />
        <Platform />
        <Pricing />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
