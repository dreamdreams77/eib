// The Place Between Everything. It has been here the whole time, becoming itself.
import * as THREE from 'three';
import { Place } from '../Place';
import type { Game } from '../../Game';
import { island, tree, v3 } from '../../gfx/forms';
import { rng } from '../../gfx/noise';
import { PLACES, RING } from '../../content/ring';
import { ORDER } from '../../content/threads';
import { water } from '../../gfx/water';
import { halo, motes } from '../Motes';
import { CENTRE_R } from '../layout';
import { Layer } from '../../gfx/materials';

const TAU = Math.PI * 2, NOTES = [60, 64, 67, 71, 74, 77, 81];
export class Between extends Place {
  private lights: { s: THREE.Sprite; p: THREE.Vector3; on: number }[] = []; private pool!: THREE.Mesh; private finaleT = -1; private letterReady = false; onLetter: () => void = () => {};
  constructor(g: Game) { super(g, 'between', -1); }
  build() {
    const { g } = this, r = rng(77), k = this.kit(), sh = this.kit(), fo = this.leaves();
    island(sh, 7.4, 31, { mat: 'ground', c: '#8d9a86', rim: '#a79aa0' }, 9); g.walk.disc(this.frame, 0, 0, 6.6, 0, () => g.r.has('here')); g.walk.region(this.frame, (x, z) => { const d = Math.hypot(x, z); return d > 6 && d < CENTRE_R + 1 && PLACES.some((_, i) => { const a = (i / 7) * TAU, al = Math.sin(a) * x + Math.cos(a) * z, si = Math.abs(Math.cos(a) * x - Math.sin(a) * z); return al > 0 && si < 0.95; }) ? 0 : null; }, () => g.r.has('here'));
    // Trunk first: there from the beginning, pale in the mist. Two limbs lean out like open arms.
    const t = tree(sh, 0, -0.1, 0, { h: 12.5, r: 0.78, seed: 58, c: '#d9cdc6', levels: 4, splits: 3, spread: 1.25, lift: 0.14, twist: 0.7, roots: 12, pale: 2.1 }); g.walk.circle(this.frame, 0, 0, 1);
    // One sweep of strands for each thing understood, in the colour of where it was understood.
    const crown = [...t.tips, ...t.limbs].filter(p => p.y > 4.2), by = (p: THREE.Vector3) => Math.floor(((Math.atan2(p.x, p.z) / TAU + 1) % 1) * 7);
    PLACES.forEach((id, i) => {
      const layer = new Layer(v3(Math.sin((i + 0.5) / 7 * TAU) * 2, 8, Math.cos((i + 0.5) / 7 * TAU) * 2), 15, RING[id].color), lf = this.leaves(layer), base = new THREE.Color('#e9eee2'), tint = new THREE.Color(RING[id].color), mine = crown.filter(p => by(p) === i || r() < 0.09);
      for (let q = 0; q < 150; q++) { const s = mine.length ? mine[(r() * mine.length) | 0] : v3(Math.sin((i + r()) / 7 * TAU) * 3, 7, Math.cos((i + r()) / 7 * TAU) * 3), out = 1 + r() * 0.28, y = s.y + r() * 0.5, len = Math.min(y - 0.7, 1.6 + r() * r() * 5.4); lf.add('willow', { p: { x: s.x * out + (r() - 0.5) * 1, y, z: s.z * out + (r() - 0.5) * 1 }, s: 0.85 + r() * 0.5, sy: len, r: [0, Math.atan2(s.x, s.z) + (r() - 0.5) * 1.3, 0], c: base.clone().lerp(tint, r() > 0.82 ? 0.6 : 0.1 + r() * 0.16).multiplyScalar(0.95 + r() * 0.5) }); }
      this.shell.add(lf.build()); g.perspective.add(() => true, { when: x => x.m.understood.filter(u => u !== 'between').length > i && x.has(ORDER[i]), apply: v => layer.set(v), seconds: 9 });
      // The seven lights.
      const a = ((i + 0.5) / 7) * TAU, p = v3(Math.sin(a) * 3.1, 1.75 + (i % 2) * 0.35, Math.cos(a) * 3.1), s = halo(RING[id].color, 0.9, 1.5); s.position.copy(p); this.inner.add(s); this.lights.push({ s, p, on: 0 }); this.lamp([p.x, p.y, p.z], RING[id].color, 4, 6, () => (g.r.stepped('notes', String(i)) ? 1 : 0));
      this.thing({ id: 'light' + i, at: [p.x, p.y, p.z], r: 0.5, near: 5, name: 'A light from ' + RING[id].name, when: () => g.r.has('here'), looks: [LINES[i]], tap: () => { g.score.bell(NOTES[i], 0.09, undefined, 5); g.score.pluck(NOTES[i] - 12, 0.12, undefined, 4); g.hud.say(LINES[i]); if (g.r.step('notes', String(i)) && g.r.done('notes')) this.finaleT = 0; } });
    });
    for (let i = 0; i < 150; i++) { const a = r() * TAU, d = 1.4 + r() * 5; fo.add(r() > 0.22 ? 'grass' : 'blossom', { p: { x: Math.sin(a) * d, y: r() > 0.5 ? 0 : 0.03, z: Math.cos(a) * d }, s: 0.4 + r() * 0.4, sy: 0.25 + r() * 0.35, r: [0, r() * 6, 0], c: ['#a8b598', '#8fa58c', '#c7c3a2', '#d8b9c4'][(r() * 4) | 0] }); }
    // Round pool with a rim, so the tree stands in its own reflection.
    this.pool = water(new THREE.RingGeometry(6.4, CENTRE_R - 0.4, 80, 1), { deep: '#0d1230', tint: '#5a5f96', mirror: g.engine.q.mirror, res: g.engine.q.tier === 'high' ? 1024 : 512, ripple: 0.2 }); this.pool.rotation.x = -Math.PI / 2; this.pool.position.y = -0.42; this.inner.add(this.pool);
    sh.ring('marble', CENTRE_R - 0.35, 0.34, { p: [0, -0.34, 0], r: [Math.PI / 2, 0, 0], c: '#e6dcda' }, 90); island(sh, CENTRE_R + 0.1, 12, { mat: 'rock', c: '#a79aa0', rim: '#b5a49c', bare: true }, 11);
    PLACES.forEach((_, i) => { const a = (i / 7) * TAU; for (let q = 0; q < 7; q++) { const d = 6.9 + q * 1.15; k.lathe('marble', [[0, -0.6], [0.7, -0.4], [0.9, -0.05], [0.86, 0], [0, 0]], { p: [Math.sin(a) * d, 0, Math.cos(a) * d], r: [0, r() * 6, 0], c: '#efe6e2' }, 12); } });
    this.inner.add(k.build(), fo.build(), motes({ n: 220, box: [30, 9, 30], at: [0, 0, 0], color: '#ffe3c8', size: 0.034, drift: 0.22, rise: 0.09, blink: 0.5, power: 1.1 })); this.shell.add(sh.build());
    this.thing({ id: 'letter', at: [0, 1.15, 1.35], r: 0.6, near: 4.6, name: 'Something tucked into the roots', when: () => g.r.has('between'), looks: ['Folded once. It has been here longer than you have.'], tap: () => this.onLetter() });
    const page = this.emerges([0, 1, 1.3], x => x.has('between'), kk => { kk.box('smoothed', 0.34, 0.012, 0.24, { p: [0, 1.15, 1.32], r: [0.9, 0.15, 0.1], c: '#fff3d8' }); kk.ball('glow', 0.03, { p: [0, 1.17, 1.36], c: '#ff8f6a', glow: 1.2 }, 8); }, { reach: 3, seconds: 3 }); void page;
  }
  update(dt: number, t: number, near: number) {
    const g = this.g, open = g.r.has('here'); this.pool.visible = near < 60;
    this.lights.forEach((l, i) => { const on = g.r.stepped('notes', String(i)); l.on += ((on ? 1 : 0) - l.on) * Math.min(1, dt * 2); l.s.visible = open; l.s.position.y = l.p.y + Math.sin(t * 0.8 + i) * 0.07; l.s.scale.setScalar(0.55 + l.on * 0.9 + Math.sin(t * 1.7 + i * 2) * 0.05); });
    if (near < 7) g.floor = () => 'grass'; if (near < CENTRE_R) g.wet = 0.35;
    if (this.finaleT >= 0) { const was = this.finaleT; this.finaleT += dt; NOTES.forEach((n, i) => { const at = 0.6 + i * 0.42; if (was < at && this.finaleT >= at) { g.score.bell(n, 0.1, undefined, 7); g.score.pluck(n - 12, 0.14, undefined, 5); } }); if (was < 4.4 && this.finaleT >= 4.4) { NOTES.forEach(n => g.score.pluck(n, 0.09, undefined, 7)); g.understand('between'); this.finaleT = -1; } } void this.letterReady;
  }
}
const LINES = ['A light left on, so that somebody would know they were expected.', 'A room that kept pace with you, and never once mentioned it.', 'The note that moved, and the two that held the door.', 'The one spot on the floor where all of it made sense.', 'A small leaf, on the back, where hardly anyone would look.', 'The way it opened when you weren’t watching.', 'The same room every time. And you, looking closer.'];
