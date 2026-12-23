// Many lamps, few lights: the nearest ones borrow real lights and fade in and out as they change hands.
import * as THREE from 'three';
import { damp } from '../gfx/noise';
interface Lamp { p: THREE.Vector3; c: THREE.Color; power: number; dist: number; level: () => number; seed: number }
export class Lamps {
  private lamps: Lamp[] = []; private slots: { light: THREE.PointLight; lamp: Lamp | null }[] = [];
  constructor(scene: THREE.Scene, n: number) { for (let i = 0; i < n; i++) { const light = new THREE.PointLight(0xffffff, 0, 10, 1.7); scene.add(light); this.slots.push({ light, lamp: null }); } }
  add(p: THREE.Vector3, c: string, power: number, dist: number, level: () => number) { const l = { p, c: new THREE.Color(c), power, dist, level, seed: this.lamps.length * 2.3 }; this.lamps.push(l); return l; }
  update(at: THREE.Vector3, dt: number, t: number) {
    const best = this.lamps.map(l => ({ l, v: (l.level() * l.power) / (4 + l.p.distanceToSquared(at)) })).filter(x => x.v > 0.004).sort((a, b) => b.v - a.v).slice(0, this.slots.length).map(x => x.l), free = best.filter(l => !this.slots.some(s => s.lamp === l));
    for (const s of this.slots) {
      const keep = s.lamp && best.includes(s.lamp), want = keep ? s.lamp!.power * s.lamp!.level() * (0.93 + 0.07 * Math.sin(t * 7 + s.lamp!.seed) * Math.sin(t * 3.1 + s.lamp!.seed)) : 0; s.light.intensity = damp(s.light.intensity, want, keep ? 6 : 12, dt);
      if (!keep && s.light.intensity < 0.05) { s.lamp = free.shift() ?? null; s.light.intensity = 0; if (s.lamp) { s.light.position.copy(s.lamp.p); s.light.color.copy(s.lamp.c); s.light.distance = s.lamp.dist; } }
    }
  }
}
