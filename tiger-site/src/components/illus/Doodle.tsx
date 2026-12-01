import { useMemo } from 'react';
import { doodle } from '../../doodles';

/** One hand-drawn, self-animating doodle. */
export function Doodle({ name, seed = 1, className = '', style }: { name: string; seed?: number; className?: string; style?: React.CSSProperties }) {
  const html = useMemo(() => doodle(name, seed), [name, seed]);
  return <span className={`doo ${className}`} style={style} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;
}
