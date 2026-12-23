// The Perspective Engine. A facet is a condition over what is understood plus what it does to the world.
// Facets wait until the player is near enough to witness them, then ease from 0 to 1.
import type { Recognition } from './state';

export interface Facet {
  when: (r: Recognition) => boolean;
  /** Called with an eased 0..1 while changing, and once with the settled value. */
  apply: (t: number) => void;
  seconds?: number;
  /** Called once when it starts to change in front of the player (not when restored from a save). */
  onset?: () => void;
}
interface Live extends Facet { t: number; started: boolean; near: () => boolean }

export class Perspective {
  private live: Live[] = [];
  constructor(private r: Recognition) {}
  add(near: () => boolean, f: Facet) {
    const on = f.when(this.r); this.live.push({ ...f, t: on ? 1 : 0, started: on, near }); f.apply(on ? 1 : 0);
  }
  update(dt: number) {
    for (const f of this.live) {
      const want = f.when(this.r) ? 1 : 0;
      if (f.t === want || !f.near()) continue;
      if (want && !f.started) { f.started = true; f.onset?.(); }
      const s = dt / (f.seconds ?? 3); f.t = want ? Math.min(1, f.t + s) : Math.max(0, f.t - s);
      if (!want && f.t === 0) f.started = false;
      f.apply(f.t * f.t * (3 - 2 * f.t));
    }
  }
  get pending() { return this.live.filter(f => f.when(this.r) && f.t < 1).length; }
}
