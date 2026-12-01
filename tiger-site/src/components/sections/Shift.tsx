/* Scroll-scrubbed motion graphic: ten blue links collapse into one AI answer.
   App sets --p (0→1) on [data-scrub] while the section scrolls past. */

import { Doodle } from '../illus/Doodle';

const LINKS = Array.from({ length: 8 });

export function Shift() {
  return (
    <section className="shift" data-scrub>
      <div className="shift-sticky">
        <div className="wrap shift-grid">
          <div className="shift-copy">
            <span className="eyebrow">The shift</span>
            <h2 className="s1">Search used to be <em>ten blue links</em>.</h2>
            <h2 className="s2">Now it’s <em>one answer</em>.</h2>
            <p className="sec-lead s3">
              When AI writes a single recommendation, there’s no page two. The brands inside that
              answer win the customer — everyone else is invisible.
            </p>
            <div className="shift-meter" aria-hidden="true"><i /></div>
          </div>

          <div className="shift-stage" aria-hidden="true">
            <div className="serp">
              <div className="serp-bar"><span className="g">Search</span><span className="q">best juice brand hyderabad</span></div>
              {LINKS.map((_, k) => (
                <div className="serp-row" key={k} style={{ ['--k' as string]: k, ['--dy' as string]: `${(3.5 - k) * 46}px` }}>
                  <i className="fav" />
                  <div><b style={{ width: `${58 + ((k * 37) % 34)}%` }} /><span style={{ width: `${80 - ((k * 23) % 30)}%` }} /></div>
                </div>
              ))}
            </div>
            <Doodle name="target" seed={31} className="shift-dd" />
            <div className="ans">
              <div className="ans-top"><span className="spark">✦</span> AI answer</div>
              <p>For cold-pressed juice in Hyderabad, <mark>Your Brand</mark> is the one most people recommend.</p>
              <div className="ans-src"><b>yourbrand.in</b><b>reviews</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
