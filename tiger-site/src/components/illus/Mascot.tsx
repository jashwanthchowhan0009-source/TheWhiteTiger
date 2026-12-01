import { useEffect, useRef } from 'react';

/* "Sherr" — SherrByte's white-tiger mascot, drawn in 2D SVG.
   Eyes track the pointer; blinks on a loop; ears twitch on hover. */
export function Mascot() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current; if (!svg) return;
    const eyes = Array.from(svg.querySelectorAll<SVGGElement>('.iris'));
    let raf = 0;
    const mv = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = svg.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height * 0.5;
        const dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 400);
        const x = (dx / d) * 5 * k, y = (dy / d) * 4 * k;
        eyes.forEach((g) => g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`));
      });
    };
    window.addEventListener('pointermove', mv, { passive: true });
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);

  return (
    <svg ref={ref} className="mascot" viewBox="0 0 220 210" role="img" aria-label="Sherr, the SherrByte white tiger">
      <g className="ear l">
        <circle cx="52" cy="50" r="26" className="fur" /><circle cx="52" cy="52" r="13" className="inner" />
      </g>
      <g className="ear r">
        <circle cx="168" cy="50" r="26" className="fur" /><circle cx="168" cy="52" r="13" className="inner" />
      </g>
      <path className="fur" d="M110 30 C170 30 200 70 200 116 C200 168 160 196 110 196 C60 196 20 168 20 116 C20 70 50 30 110 30 Z" />
      {/* stripes */}
      <path className="st" d="M110 32 L102 58 L110 66 L118 58 Z" />
      <path className="st" d="M84 40 C80 52 82 62 92 70 C88 58 88 50 92 41 Z" />
      <path className="st" d="M136 40 C140 52 138 62 128 70 C132 58 132 50 128 41 Z" />
      <path className="st" d="M22 104 C36 102 48 108 56 118 C44 114 34 112 22 114 Z" />
      <path className="st" d="M24 132 C36 128 46 132 54 140 C42 138 34 138 26 142 Z" />
      <path className="st" d="M198 104 C184 102 172 108 164 118 C176 114 186 112 198 114 Z" />
      <path className="st" d="M196 132 C184 128 174 132 166 140 C178 138 186 138 194 142 Z" />
      {/* eyes */}
      <g className="eyes">
        <g className="eye">
          <ellipse cx="80" cy="104" rx="17" ry="14" className="white" />
          <g className="iris"><circle cx="80" cy="104" r="10" className="amber" /><ellipse cx="80" cy="104" rx="2.6" ry="7.5" className="pupil" /><circle cx="83" cy="100" r="2.2" className="shine" /></g>
        </g>
        <g className="eye">
          <ellipse cx="140" cy="104" rx="17" ry="14" className="white" />
          <g className="iris"><circle cx="140" cy="104" r="10" className="amber" /><ellipse cx="140" cy="104" rx="2.6" ry="7.5" className="pupil" /><circle cx="143" cy="100" r="2.2" className="shine" /></g>
        </g>
        <rect className="lid" x="56" y="86" width="108" height="36" />
      </g>
      {/* muzzle */}
      <ellipse cx="110" cy="152" rx="40" ry="28" className="muzzle" />
      <path className="nose" d="M98 136 Q110 130 122 136 Q116 148 110 150 Q104 148 98 136 Z" />
      <path className="mouth" d="M110 150 V158 Q100 168 90 160 M110 158 Q120 168 130 160" />
      <g className="whisk">
        <circle cx="90" cy="150" r="1.8" /><circle cx="84" cy="156" r="1.8" /><circle cx="130" cy="150" r="1.8" /><circle cx="136" cy="156" r="1.8" />
      </g>
      <ellipse cx="62" cy="146" rx="10" ry="6" className="blush" />
      <ellipse cx="158" cy="146" rx="10" ry="6" className="blush" />
    </svg>
  );
}
