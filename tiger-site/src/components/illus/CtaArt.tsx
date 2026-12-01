import { Doodle } from './Doodle';

/** Freestyle doodle composition for the closing call-to-action. */
export function CtaArt() {
  return (
    <div className="cta-doodles">
      <div className="bubble">Let’s get you <b>cited</b>.</div>
      <Doodle name="chat" seed={21} className="cd main" />
      <Doodle name="trophy" seed={22} className="cd tr" />
      <Doodle name="megaphone" seed={23} className="cd mg" />
      <Doodle name="star" seed={24} className="cd st" />
      <Doodle name="spark" seed={25} className="cd sp" />
      <Doodle name="pin" seed={26} className="cd pn" />
      <svg className="scrib" viewBox="0 0 300 40" aria-hidden="true"><path d="M8 26C60 8 110 34 160 18C200 6 250 30 292 14" pathLength={100} /></svg>
    </div>
  );
}
