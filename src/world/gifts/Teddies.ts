// A bear on its own in the grass, and two more on a blanket who have clearly left a space.
import * as THREE from 'three';
import { damp } from '../../gfx/noise';
import { Gift } from './Gift';
import type { Kit } from '../../gfx/Kit';

export function bear(k: Kit, fur: string, pale: string, ribbon: string) {
  const f = (r: number, p: [number, number, number], s: [number, number, number] = [1, 1, 1], c = fur) => k.ball('fabric', r, { p, s, c, glow: 2.3 }, 16);
  f(0.15, [0, 0.17, 0], [1, 1.1, 0.9]); f(0.1, [0, 0.17, 0.052], [1, 1.1, 0.95], pale); f(0.125, [0, 0.41, 0.01]); for (const s of [-1, 1]) { f(0.047, [s * 0.095, 0.51, 0], [1, 1, 0.6]); f(0.028, [s * 0.095, 0.51, 0.02], [1, 1, 0.5], pale); f(0.055, [s * 0.155, 0.22, 0.05], [0.85, 1.7, 0.85]); f(0.068, [s * 0.095, 0.055, 0.14], [0.9, 0.85, 1.55]); f(0.042, [s * 0.095, 0.06, 0.235], [1, 1, 0.3], pale); k.ball('dark', 0.0135, { p: [s * 0.045, 0.435, 0.117], c: '#0b0705' }, 8); }
  f(0.056, [0, 0.385, 0.105], [1.1, 0.85, 0.9], pale); k.ball('dark', 0.017, { p: [0, 0.405, 0.155], s: [1.3, 0.8, 0.7], c: '#241510' }, 8); k.ring('fabric', 0.092, 0.017, { p: [0, 0.305, 0.01], r: [Math.PI / 2, 0, 0], c: ribbon, glow: 2.4 }, 24); for (const s of [-1, 1]) k.ball('fabric', 0.03, { p: [s * 0.036, 0.3, 0.105], s: [1.3, 0.85, 0.5], r: [0, 0, s * 0.35], c: ribbon, glow: 2.4 }, 8);
}
const LONE: [number, number, number] = [-4.4, 0, 14.4], ROOM: [number, number, number] = [5.4, 0.05, 6.3];
export class Teddies extends Gift {
  private lone!: THREE.Group; private pair: THREE.Group[] = []; private carried = false; private hold = 0; private lean = 0; private from = new THREE.Vector3();
  build() {
    const g = this.g, k = this.kit(); k.soft('fabric', 2, 0.03, 1.5, { p: [ROOM[0], 0.02, ROOM[2]], r: [0, 0.3, 0], c: '#c4585a', glow: 2.2 }, 0.01); for (let i = -3; i <= 3; i++) k.box('fabric', 0.07, 0.004, 1.49, { p: [ROOM[0] + i * 0.27 * Math.cos(0.3), 0.037, ROOM[2] - i * 0.27 * Math.sin(0.3)], r: [0, 0.3, 0], c: '#f0d9b0', glow: 1.8 }); this.inner.add(k.build());
    this.pair = ([['#9a6a40', '#e2c294', '#3f6fae', -0.46, 0.55], ['#d9c7a8', '#fff3dc', '#5e9a78', 0.46, -0.05]] as const).map(([f, p, r, x, ry]) => { const b = this.part(q => bear(q, f, p, r)); b.position.set(ROOM[0] + x, ROOM[1], ROOM[2]); b.rotation.y = ry + 0.25; b.scale.setScalar(1.15); return b; });
    this.lone = this.part(q => bear(q, '#7a5a58', '#d8b6a6', '#e0a13c')); this.lone.scale.setScalar(1.15); this.rest();
    this.thing({ id: this.key('lone'), at: LONE, follow: this.lone, r: 0.5, near: 5.2, name: this.line('lone', 'A bear, by itself'), when: () => !this.carried && !this.done, looks: this.looks(), tap: () => { this.carried = true; this.hold = 0; this.lone.getWorldPosition(this.from); g.score.right(); this.say('lift'); } });
    this.thing({ id: this.key('pair'), at: [ROOM[0], 0.35, ROOM[2]], r: 0.85, near: 4.4, name: this.line('pair', 'Two bears and a space'), looks: [{ text: this.line('pairlook', '') }, { when: () => this.done, text: this.line('after', '') }], tap: () => {
      if (!this.carried) { this.say(this.done ? 'after' : 'pairlook'); return; } this.carried = false; this.inner.attach(this.lone); this.finish(); this.lean = 0; g.score.understood(); this.say('done');
    } });
  }
  private rest() { this.inner.add(this.lone); const [x, y, z] = this.done ? ROOM : LONE; this.lone.position.set(x, y, z); this.lone.rotation.set(0, this.done ? 0.3 : 0.5, 0); this.lone.scale.setScalar(1.15); if (this.done) this.lean = 1; }
  protected live(dt: number, t: number) {
    if (this.carried) { this.hold = damp(this.hold, 1, 4, dt); const c = this.g.engine.camera; if (this.lone.parent !== c) c.add(this.lone); const to = new THREE.Vector3(0.36, -0.62 + Math.sin(t * 1.7) * 0.006, -0.86), was = c.worldToLocal(this.from.clone()); this.lone.position.lerpVectors(was, to, this.hold); this.lone.rotation.set(0.1, -0.5, 0.06); this.lone.scale.setScalar(0.9); if (this.distance() > 24) { this.carried = false; this.rest(); } return; }
    if (this.done) { this.lean = damp(this.lean, 1, 2.2, dt); const to = new THREE.Vector3(...ROOM); this.lone.position.lerp(to, 1 - Math.exp(-dt * 5)); this.lone.rotation.set(0, damp(this.lone.rotation.y, 0.3, 4, dt), 0); this.lone.scale.setScalar(1.15); this.pair.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.16 * this.lean; b.position.x = ROOM[0] + (i ? 1 : -1) * (0.46 - 0.1 * this.lean); }); }
    else this.lone.rotation.z = Math.sin(t * 0.6) * 0.015;
  }
}
