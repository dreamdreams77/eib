// A contest of terrible puns, against an egg who has had enough. Nobody can lose it. The worse the answer, the more it cracks.
import * as THREE from 'three';
import { damp, rng } from '../../gfx/noise';
import { halo } from '../Motes';
import { Gift, Sparks, lettering } from './Gift';

const R = 0.25, TALL = 1.3, SPLIT = 0.98, CUP = 0.86, TAU = Math.PI * 2;
/** Where the shell will break: a jagged line round the top. */
const rim = (a: number) => { const z = (a / TAU) * 13, f = z - Math.floor(z); return SPLIT + (f < 0.5 ? f * 4 - 1 : 3 - f * 4) * 0.075 + Math.sin(a * 3) * 0.03; };
const on = (th: number, a: number, r = R): [number, number, number] => [Math.sin(th) * Math.sin(a) * r, Math.cos(th) * r * TALL, Math.sin(th) * Math.cos(a) * r];
function shell(top: boolean, inside = false) {
  const U = 104, V = 22, r = inside ? R * 0.955 : R, p: number[] = [], n: number[] = [], uv: number[] = [], ix: number[] = [];
  for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) { const a = (u / U) * TAU, e = rim(a), th = top ? (v / V) * e : e + (v / V) * (Math.PI - e), q = on(th, a, r), m = new THREE.Vector3(q[0], q[1] / (TALL * TALL), q[2]).normalize().multiplyScalar(inside ? -1 : 1); p.push(...q); n.push(m.x, m.y, m.z); uv.push(u / U, v / V); }
  for (let v = 0; v < V; v++) for (let u = 0; u < U; u++) { const a = v * (U + 1) + u, b = a + U + 1; if (inside) ix.push(a, a + 1, b, b, a + 1, b + 1); else ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
}
export class Duel extends Gift {
  private egg = new THREE.Group(); private lid!: THREE.Group; private brows: THREE.Group[] = []; private lids: THREE.Group[] = []; private cracks: THREE.Group[] = []; private note!: THREE.Mesh; private mouth!: THREE.Group; private glow!: THREE.Sprite; private sparks = new Sparks(400, 0.05);
  private busy = false; private stage = 0; private open = 0; private wobble = 0; private cross = 1; private blink = 2; private dim = 1; private at = new THREE.Vector3(-1.75, 0, -7.5);
  build() {
    const g = this.g, { x: X, z: Z } = this.at, k = this.kit(), face = 0.35;
    k.at(X, 0, Z, face, () => { k.lathe('stone', [[0, 0], [0.34, 0], [0.33, 0.06], [0.25, 0.1], [0.21, 0.16], [0.2, 0.5], [0.24, 0.56], [0.27, 0.6], [0.27, 0.64], [0, 0.64]], { c: '#a8b4bc' }, 30); k.lathe('smoothed', [[0, 0.64], [0.16, 0.64], [0.15, 0.665], [0.055, 0.69], [0.05, 0.72], [0.1, 0.75], [0.185, 0.82], [0.225, 0.92], [0.215, 0.925], [0.17, 0.84], [0, 0.8]], { c: '#5f7fc0', glow: 1.5 }, 40); k.ring('gold', 0.221, 0.007, { p: [0, 0.922, 0], r: [Math.PI / 2, 0, 0], c: '#e9c27a' }, 48); });
    this.inner.add(k.build()); g.walk.circle(this.frame, X, Z, 0.4); this.egg.position.set(X, CUP, Z); this.egg.rotation.y = face; this.inner.add(this.egg); const cream = '#e2c194', red = '#c23a2a', ink = '#1d120d', mid = R * TALL * 0.93;
    const body = this.part(q => {
      q.add('smoothed', shell(false), { c: cream, glow: 1.05 }); q.add('smoothed', shell(false, true), { c: '#dccaa8', glow: 1 }); q.ball('glow', R * 0.62, { p: [0, -0.02, 0], s: [1, 0.8, 1], c: '#ffb52e', glow: 1.25 }, 24);
      for (const s of [-1, 1]) { q.ball('smoothed', 0.036, { p: on(1.36, s * 0.34, R * 0.975), s: [1, 1.15, 0.7], c: '#fffdf6', glow: 1.6 }, 18); q.ball('dark', 0.0165, { p: on(1.37, s * 0.3, R * 1.075), s: [1, 1.15, 0.7], c: ink }, 12); q.ball('glow', 0.0045, { p: on(1.335, s * 0.28, R * 1.12), c: '#ffffff', glow: 1.5 }, 6); }
      const r = rng(7); for (let i = 0; i < 26; i++) q.ball('smoothed', 0.003 + r() * 0.004, { p: on(1.25 + r() * 0.9, (0.6 + r() * 0.75) * (i % 2 ? 1 : -1), R * 1.0), s: [1, 1, 0.5], c: '#b5472c' }, 6);
      q.tube('smoothed', [[0.03, -0.12, -0.23], [0.16, -0.1, -0.31], [0.3, 0.02, -0.28], [0.27, 0.17, -0.24], [0.36, 0.24, -0.22]], 0.013, { c: red, glow: 1.4 }, 30, 8); q.add('smoothed', new THREE.ConeGeometry(0.04, 0.07, 4), { p: [0.385, 0.26, -0.215], r: [0, 0, -0.95], c: red, glow: 1.4 });
    }, this.egg); body.position.y = mid;
    this.mouth = this.part(q => q.ring('dark', 0.046, 0.0065, { r: [0, 0, 0.35], c: ink }, 20, Math.PI - 0.7), this.egg, false); this.mouth.position.set(0, mid + on(1.86, 0)[1], on(1.86, 0)[2] * 0.99);
    // The lid tips back on the far edge of the break.
    const hinge = new THREE.Vector3(0, mid + Math.cos(SPLIT) * R * TALL, -Math.sin(SPLIT) * R); this.lid = this.part(q => q.within(new THREE.Matrix4().makeTranslation(0, mid - hinge.y, -hinge.z), () => { q.add('smoothed', shell(true), { c: cream, glow: 1.05 }); q.add('smoothed', shell(true, true), { c: '#dccaa8', glow: 1 }); for (const s of [-1, 1]) q.tube('smoothed', [on(0.52, s * 1.35, R * 0.95), on(0.56, s * 1.4, R * 1.2), on(0.42, s * 1.45, R * 1.42)], 0.021, { c: red, glow: 1.4 }, 14, 9); for (const s of [-1, 1]) q.add('smoothed', new THREE.ConeGeometry(0.021, 0.05, 9), { p: on(0.365, s * 1.45, R * 1.5), r: [0, 0, s * 0.35], c: red, glow: 1.4 }); }), this.egg); this.lid.position.copy(hinge);
    for (const s of [-1, 1]) { const b = this.part(q => q.soft('dark', 0.074, 0.015, 0.014, { c: ink }, 0.006), this.egg, false), p = on(1.155, s * 0.33, R * 1.06); b.position.set(p[0], p[1] + mid, p[2]); this.brows.push(b); const l = this.part(q => q.ball('smoothed', 0.041, { s: [1, 1.12, 0.72], c: '#e6cda6', glow: 1.05 }, 16), this.egg, false), e = on(1.36, s * 0.34, R * 0.99); l.position.set(e[0], e[1] + mid, e[2]); l.visible = false; this.lids.push(l); }
    // Four cracks, each longer than the last.
    const r = rng(31); [[0.75, 3], [-0.85, 4], [0.05, 3], [-0.35, 5]].forEach(([a0, n], i) => this.cracks.push(this.part(q => { let a = a0, th = rim(a0); const run = (a: number, th: number, n: number, w: number) => { for (let j = 0; j < n; j++) { const a2 = a + (j % 2 ? -1 : 1) * (0.07 + r() * 0.09), t2 = th + 0.07 + r() * 0.07, A = on(th, a, R * 1.002), B = on(t2, a2, R * 1.002); q.bar('dark', { x: A[0], y: A[1], z: A[2] }, { x: B[0], y: B[1], z: B[2] }, w, { c: '#3a2416' }, 5); a = a2; th = t2; if (j === 1 && w > 0.002) run(a, th, 2, 0.0016); } }; run(a, th, i === 2 ? 1 : n, 0.0032); for (let j = 0; j < 14; j++) { const s = a0 - 0.5 + j * 0.07, A = on(rim(s), s, R * 1.002), B = on(rim(s + 0.07), s + 0.07, R * 1.002); q.bar('dark', { x: A[0], y: A[1], z: A[2] }, { x: B[0], y: B[1], z: B[2] }, 0.0026, { c: '#3a2416' }, 5); } }, this.egg, false))); for (const c of this.cracks) { c.position.y = mid; c.visible = false; }
    this.note = lettering(this.line('note', ''), { w: 0.34, h: 0.2, size: 0.029, ink: '#33241a', paper: '#c9b58f' }).m; this.note.position.set(0, mid + 0.02, 0.02); this.note.visible = false; this.egg.add(this.note); this.glow = halo('#ffc85a', 1.3, 1); this.glow.position.set(0, mid + 0.18, 0); (this.glow.material as THREE.SpriteMaterial).opacity = 0; this.egg.add(this.glow); this.shell.add(this.sparks.points);
    this.lamp([X + 0.35, 2, Z + 1.05], '#ffcf98', 3.6, 5, () => this.dim * (this.busy ? 1 : 0.75));
    this.thing({ id: this.key('egg'), at: [X, CUP - 0.02, Z], r: 0.5, near: 4, name: this.line('name', 'An egg, glaring'), when: () => !this.busy, looks: this.looks(), tap: () => void this.play() });
  }
  private gone = () => { const l = this.player; return Math.hypot(l.x - this.at.x, l.z - this.at.z) > 6; };
  private async ask(o: string[]) { const h = this.g.hud; let live = true; void this.until(() => !live || this.gone()).then(() => { if (live && h.choosing) h.unchoose(); }); const c = await h.choose(o); live = false; return c; }
  private crack() { this.stage++; this.wobble = 1; this.cross = Math.max(-1, 1 - this.stage * 0.5); this.g.score.tick(); this.g.score.click(); }
  private async play() {
    const g = this.g, h = g.hud, rounds = this.words.rounds ?? [], heard = () => this.until(() => !h.talking || this.gone()); if (this.busy || !rounds.length) return; this.busy = true; this.stage = 0; this.cross = 1; this.open = 0; this.wobble = 0.5; this.say(this.done ? 'again' : 'intro');
    for (const [i, r] of rounds.entries()) {
      await heard(); if (this.gone()) break; h.say(r.text); await this.until(() => h.lastLine || this.gone()); if (this.gone()) break; const c = await this.ask(r.choose.map(x => x.label)); if (c < 0) break;
      if (r.force && r.choose[c].label !== r.force.label) { this.wobble = 0.6; h.say([r.choose[c].reply, ...r.force.nudge]); await this.until(() => (h.talking && h.lastLine) || this.gone()); if (this.gone() || (await this.ask([r.force.label])) < 0) break; }
      if (i < rounds.length - 1) { this.crack(); h.say(r.choose[c].reply); continue; }
      // The big one.
      const t = g.score.now + 0.05; g.score.organ([38, 50, 57, 62, 65], t, 0.5); g.score.organ([37, 49, 57, 61, 64, 70], t + 0.75, 1.5, 0.055); this.dim = 0.08; this.wobble = 2.2; this.cross = -1; this.stage = 4; h.say(r.force ? r.choose.find(x => x.label === r.force!.label)?.reply ?? '' : r.choose[c].reply); await this.pause(2.3);
      this.open = 1; this.dim = 1; g.score.understood(); const p = this.at; this.sparks.burst({ x: p.x, y: CUP + 0.55, z: p.z }, '#ffcf6a', g.settings.calm ? 40 : 130, 1.5, 0.9, 2); this.sparks.burst({ x: p.x, y: CUP + 0.55, z: p.z }, '#fff3d8', 50, 0.9, 0.7, 2.4); await heard(); this.finish(); this.say('done');
    }
    if (this.gone() && !this.open) { this.say('left'); this.stage = 0; this.cross = 1; } this.busy = false;
  }
  protected live(dt: number, t: number) {
    const calm = this.g.settings.calm ? 0.25 : 1; this.wobble = damp(this.wobble, 0, 1.5, dt); this.egg.rotation.z = (Math.sin(t * 15) * this.wobble * 0.07 + Math.sin(t * 0.9) * 0.012) * calm; this.egg.rotation.x = Math.sin(t * 11 + 1) * this.wobble * 0.035 * calm; this.cracks.forEach((c, i) => (c.visible = this.stage > i && !(this.open && i === 2)));
    const w = this.open || (this.done && !this.busy) ? 1 : 0; this.lid.rotation.x = damp(this.lid.rotation.x, -w * 1.55, 5, dt); const o = -this.lid.rotation.x / 1.55; this.note.visible = o > 0.15; this.note.position.y = R * TALL * 0.93 + 0.02 + o * 0.25; this.note.rotation.x = -0.12; (this.glow.material as THREE.SpriteMaterial).opacity = o * 0.4; this.sparks.update(dt);
    this.mouth.scale.y = damp(this.mouth.scale.y, w ? -1 : 1 - this.stage * 0.22, 5, dt); this.mouth.rotation.x = 0.25;
    if ((this.blink -= dt) < 0) this.blink = 2 + Math.random() * 3.5; this.lids.forEach(l => (l.visible = this.blink < 0.13)); this.brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = damp(b.rotation.z, s * (this.cross > 0 ? 0.42 * this.cross : 0.3 * this.cross), 6, dt); });
  }
}
