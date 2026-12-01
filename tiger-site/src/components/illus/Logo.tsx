import { Doodle } from './Doodle';

/** SherrByte mark: a hand-drawn answer bubble that keeps "typing". */
export function Logo({ size = 34 }: { size?: number }) {
  return <Doodle name="chat" seed={3} className="logo" style={{ width: size, height: size }} />;
}
