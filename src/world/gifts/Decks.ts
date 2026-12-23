// Two turntables in a wood. Every groove here is written for this place and synthesised; the crate only talks about real records.
import * as THREE from 'three';
import { damp } from '../../gfx/noise';
import { shared } from '../../gfx/materials';
import { halo } from '../Motes';
import type { Kit } from '../../gfx/Kit';
import { Gift, lettering } from './Gift';

const AT: [number, number] = [-6.2, -5.2], RY = 0.87, TOP = 0.93;
interface Groove { bpm: number; roots: number[]; bass: number[]; tune: (number | null)[] }
/** Steps are sixteenths. Tune numbers count up a pentatonic scale from the bar's root. */
const GROOVES: Groove[] = [
  { bpm: 118, roots: [45, 41, 48, 43], bass: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1], tune: [4, null, null, 2, null, null, 3, null, 1, null, null, 2, null, 0, null, null] },
  { bpm: 124, roots: [48, 43, 45, 41], bass: [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0], tune: [0, null, 2, null, 3, null, 2, 4, null, 3, null, 2, null, null, 1, null] },
  { bpm: 104, roots: [41, 48, 50, 45], bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1], tune: [2, null, null, null, 3, null, null, 4, null, null, 2, null, null, null, 0, null] },
  { bpm: 112, roots: [40, 48, 43, 50], bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0], tune: [0, null, null, 3, null, null, 2, null, null, 4, null, null, 3, null, 1, null] },
  { bpm: 128, roots: [45, 45, 41, 43], bass: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1], tune: [4, null, 4, null, null, 3, null, null, 4, null, 2, null, null, 0, null, 1] },
];
const PENTA = [0, 3, 7, 10, 12], MAJOR = [0, 4, 7, 9, 12];
function horse(k: Kit) {
  const c = '#f2c25e', b = (r: number, p: [number, number, number], s: [number, number, number], r2: [number, number, number] = [0, 0, 0]) => k.ball('gold', r, { p, s, r: r2, c, glow: 1.7 }, 14);
  b(0.05, [0, 0.155, 0], [0.78, 0.85, 1.65]); b(0.032, [0, 0.21, 0.085], [0.75, 1.75, 0.95], [0.55, 0, 0]); b(0.025, [0, 0.262, 0.13], [0.75, 0.8, 1.75], [0.5, 0, 0]); for (const s of [-1, 1]) { b(0.008, [s * 0.012, 0.288, 0.108], [0.7, 1.9, 0.7]); k.tube('gold', [[s * 0.024, 0.14, 0.06], [s * 0.026, 0.1, 0.1 + s * 0.012], [s * 0.026, 0.06, 0.075 + s * 0.02], [s * 0.026, 0.045, 0.05 + s * 0.03]], 0.0085, { c, glow: 1.7 }, 12); k.tube('gold', [[s * 0.024, 0.14, -0.06], [s * 0.028, 0.095, -0.05 - s * 0.012], [s * 0.026, 0.055, -0.085], [s * 0.026, 0.03, -0.075]], 0.009, { c, glow: 1.7 }, 12); } k.tube('gold', [[0, 0.18, -0.08], [0, 0.185, -0.12], [0, 0.13, -0.15], [0, 0.09, -0.135]], 0.012, { c, glow: 1.7 }, 14); for (let i = 0; i < 6; i++) k.ball('gold', 0.011, { p: [0, 0.285 - i * 0.017, 0.095 - i * 0.014], s: [0.5, 1, 1.4], c: '#ffe2a0' }, 7); k.cyl('brass', 0.0035, 0.0035, 0.33, { p: [0, 0.165, 0.005], c: '#fff0c8' }, 8);
}
export class Decks extends Gift {
  private plates: THREE.Group[] = []; private layers = 0; private spin = 0; private next = 0; private step = 0; private pulse = 0; private lights: THREE.Sprite[] = []; private sleeve!: ReturnType<typeof lettering>; private front!: THREE.Group; private flip = 0; private rest = 0; private neon!: ReturnType<typeof lettering>;
  private get records() { return this.words.records ?? []; }
  private get at() { return this.records.length ? this.dial('record') % this.records.length : 0; }
  build() {
    const g = this.g, k = this.kit(), inv = new THREE.Group(); inv.position.set(AT[0], 0, AT[1]); inv.rotation.y = RY; this.inner.add(inv);
    k.soft('planks', 1.9, 0.07, 0.78, { p: [0, TOP - 0.05, 0], c: '#6a4128' }, 0.02); for (const x of [-0.84, 0.84]) { k.soft('planks', 0.08, 0.86, 0.7, { p: [x, 0.43, 0], c: '#54331f' }); } k.soft('planks', 1.6, 0.34, 0.05, { p: [0, 0.62, 0.3], c: '#5e3a24' });
    for (const x of [-0.56, 0.56]) { k.soft('metal', 0.62, 0.09, 0.5, { p: [x, TOP + 0.03, 0], c: '#272b38' }, 0.02); k.ball('brass', 0.024, { p: [x + 0.25, TOP + 0.1, -0.17], c: '#d9b068' }, 12); k.tube('brass', [[x + 0.25, TOP + 0.11, -0.17], [x + 0.25, TOP + 0.115, 0.04], [x + 0.15, TOP + 0.1, 0.12]], 0.007, { c: '#e6d2a0' }, 14); k.ball('glow', 0.009, { p: [x - 0.26, TOP + 0.08, 0.2], c: '#ff6a4a', glow: 3 }, 6); }
    k.soft('metal', 0.36, 0.11, 0.5, { p: [0, TOP + 0.035, 0], c: '#343a4a' }, 0.015); for (let i = 0; i < 9; i++) k.cyl('brass', 0.017, 0.02, 0.022, { p: [-0.1 + (i % 3) * 0.1, TOP + 0.1, -0.16 + Math.floor(i / 3) * 0.085], c: '#cfa865' }, 12); k.soft('dark', 0.24, 0.006, 0.02, { p: [0, TOP + 0.092, 0.17], c: '#0c0d14' }); k.soft('brass', 0.03, 0.03, 0.045, { p: [0.02, TOP + 0.1, 0.17], c: '#f1d79c' }, 0.006);
    // Headphones, the good kind.
    k.tube('metal', [[-0.09, TOP + 0.0, 0.47], [-0.1, TOP + 0.12, 0.46], [0, TOP + 0.19, 0.44], [0.1, TOP + 0.12, 0.46], [0.09, TOP + 0.0, 0.47]].map(p => [p[0] + 0.02, p[1] - 0.24, p[2] - 0.12]) as [number, number, number][], 0.012, { c: '#20222e' }, 24); for (const s of [-1, 1]) k.cyl('fabric', 0.052, 0.052, 0.04, { p: [0.02 + s * 0.09, TOP - 0.25, 0.35], r: [0, 0, Math.PI / 2], c: '#c25a3c' }, 18);
    for (const x of [-1.5, 1.5]) { k.soft('planks', 0.62, 1.5, 0.5, { p: [x, 0.75, -0.15], c: '#3b2a2a' }, 0.03); for (const [y, r] of [[0.48, 0.21], [1.08, 0.14]] as const) { k.cyl('dark', r, r, 0.02, { p: [x, y, 0.105], r: [Math.PI / 2, 0, 0], c: '#15151d' }, 30); k.ring('brass', r, 0.012, { p: [x, y, 0.115], c: '#b98f4e' }, 34); k.ball('metal', r * 0.38, { p: [x, y, 0.105], s: [1, 1, 0.4], c: '#565a6e' }, 14); } }
    const crate = [2.45, 0, 0.45] as const; k.at(crate[0], 0, crate[2], -0.35, () => { for (const [x, z, w, d] of [[0, 0.24, 0.6, 0.03], [0, -0.24, 0.6, 0.03], [-0.29, 0, 0.03, 0.48], [0.29, 0, 0.03, 0.48]]) { for (const y of [0.42, 0.54, 0.66]) k.soft('planks', w, 0.09, d, { p: [x, y, z], c: '#a97a4c' }, 0.008); k.soft('planks', w ? 0.05 : 0.05, 0.4, 0.05, { p: [x < 0 ? -0.26 : 0.26, 0.2, z > 0 ? 0.2 : -0.2], c: '#7d5636' }); } for (let i = 0; i < 13; i++) k.soft('smoothed', 0.5, 0.5, 0.008, { p: [0, 0.68, -0.19 + i * 0.024], r: [-0.12, 0, 0], c: ['#7a3b46', '#3b5a7a', '#c08a3c', '#3f7a62', '#6a4a84', '#d8c8a4'][i % 6] }, 0.003); });
    inv.add(k.build()); g.walk.box(this.frame, AT[0], AT[1], 3.6, 0.9, undefined, -RY); g.walk.circle(this.frame, ...this.spot(crate[0], crate[2]), 0.42);
    this.plates = [-0.56, 0.56].map((x, i) => { const p = this.part(q => { q.cyl('metal', 0.205, 0.21, 0.02, { c: '#8d93a4' }, 40); q.cyl('dark', 0.195, 0.195, 0.008, { p: [0, 0.014, 0], c: '#0e0e15' }, 44); for (const r of [0.1, 0.13, 0.16, 0.185]) q.ring('metal', r, 0.0012, { p: [0, 0.019, 0], r: [Math.PI / 2, 0, 0], c: '#4a4d60' }, 48); q.cyl('smoothed', 0.062, 0.062, 0.003, { p: [0, 0.019, 0], c: i ? '#c25a3c' : '#e0a13c' }, 26); q.box('glow', 0.05, 0.001, 0.006, { p: [0.03, 0.022, 0], c: '#fff3df', glow: 1.2 }); if (!i) q.at(0, 0.02, 0, 0.4, () => horse(q), 1.35); }, inv); p.position.set(x, TOP + 0.09, 0); return p; });
    this.front = new THREE.Group(); this.sleeve = lettering(this.records[this.at]?.title ?? '', { w: 0.5, h: 0.5, size: 0.075, ink: '#fff6e0', paper: this.records[this.at]?.color ?? '#7a3b46' }); this.sleeve.m.position.set(0, 0.25, 0.006); this.front.add(this.sleeve.m); const stand = new THREE.Group(); stand.position.set(crate[0], 0, crate[2]); stand.rotation.y = -0.35; stand.add(this.front); this.front.position.set(0, 0.56, 0.2); this.front.rotation.x = -0.2; this.part(q => q.soft('smoothed', 0.505, 0.505, 0.008, { p: [0, 0.25, 0], c: '#20202a' }, 0.002), this.front, false); inv.add(stand);
    this.neon = lettering(this.line('sign', ''), { w: 2.1, h: 0.5, size: 0.2, ink: '#ffd27a', glow: true }); this.neon.m.position.set(0, 1.98, -0.3); inv.add(this.neon.m); const post = this.part(q => { for (const x of [-1.12, 1.12]) q.cyl('iron', 0.02, 0.026, 2.3, { p: [x, 1.15, -0.32], c: '#3a3f50' }, 8); q.soft('planks', 2.36, 0.58, 0.04, { p: [0, 1.98, -0.335], c: '#2b2030' }, 0.02); }, inv); void post;
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283, s = halo(['#ff7fae', '#ffc65a', '#6fe0d0', '#8fa8ff'][i % 4], 0.5, 1.3); s.position.set(Math.sin(a) * 3.1, 0.22, Math.cos(a) * 2.7 + 2.2); inv.add(s); this.lights.push(s); } this.lamp([...this.spot(0, 1.1), 0].slice(0, 1).concat(1.9, this.spot(0, 1.1)[1]) as [number, number, number], '#ffbe7c', 24, 10, () => 0.7 + this.pulse * 0.9 * (this.layers ? 1 : 0));
    this.thing({ id: this.key('decks'), at: [this.spot(-0.1, 0.1)[0], TOP + 0.16, this.spot(-0.1, 0.1)[1]], r: 0.75, near: 4.2, name: this.line('name', 'Two turntables'), looks: this.looks(), tap: () => this.tap() });
    if (this.records.length) this.thing({ id: this.key('crate'), at: [this.spot(crate[0], crate[2])[0], 0.74, this.spot(crate[0], crate[2])[1]], r: 0.42, near: 3.8, name: this.line('crate', 'A crate of records'), looks: [{ text: this.line('cratelook', '') }], tap: () => { const first = !this.dial('dug'); this.setDial(1, 'dug'); if (!first) this.setDial((this.at + 1) % this.records.length, 'record'); const r = this.records[this.at]; this.flip = 1; g.score.turn(); this.sleeve.write(r.title, r.color); g.hud.say(r.lines); this.step = 0; } });
  }
  private spot(x: number, z: number): [number, number] { const c = Math.cos(RY), s = Math.sin(RY); return [AT[0] + x * c + z * s, AT[1] - x * s + z * c]; }
  private tap() {
    const g = this.g; if (this.layers >= 4) { this.layers = 0; g.score.hush(1); g.score.turn(); this.say('stop'); return; }
    if (!this.layers) { g.score.hush(0); this.next = g.score.now + 0.08; this.step = 0; } this.layers++; g.score.click(); this.say(`layer${this.layers}`); if (this.layers === 4 && this.finish()) void this.until(() => !g.hud.talking).then(() => this.say('done'));
  }
  private play(at: number, i: number) {
    const g = this.g.score, G = GROOVES[this.at % GROOVES.length], bar = Math.floor(i / 16) % 4, q = i % 16, root = G.roots[bar], minor = [40, 45, 50].includes(root), scale = minor ? PENTA : MAJOR, L = this.layers, drop = L >= 4 && Math.floor(i / 16) % 16 === 15 && q >= 8;
    if (q % 4 === 0 && !drop) { g.kick(at, 0.34); this.beats.push(at); } if (L >= 2) { if (q % 4 === 2) g.hat(at, 0.05, true); else if (q % 2 === 0) g.hat(at, 0.022); if (q % 8 === 4) g.hat(at, 0.09, true); if (drop) g.hat(at, 0.03 + (q - 8) * 0.008); }
    if (L >= 3 && G.bass[q] && !drop) g.bass(root - 12 + (q === 14 ? 12 : 0), at, 0.17, 0.13); if (L >= 4) { const n = G.tune[q]; if (n !== null) g.pluck(root + 24 + scale[n], 0.085, at, 0.9); if (q === 0) for (const d of [0, 2, 1]) g.pluck(root + 12 + scale[d], 0.045, at + d * 0.01, 1.8); if (q === 8 && bar === 3) g.bell(root + 36 + scale[2], 0.025, at, 2); }
  } private beats: number[] = [];
  protected live(dt: number, t: number, near: number) {
    const g = this.g, now = g.score.now, on = this.layers > 0; if (on) { const s = 60 / GROOVES[this.at % GROOVES.length].bpm / 4; if (this.next < now - 0.3) this.next = now + 0.05; while (this.next < now + 0.22) { this.play(this.next, this.step++); this.next += s; } if (near > 23 || g.pocket) { this.layers = 0; g.score.hush(1); } }
    while (this.beats.length && this.beats[0] <= now) { this.beats.shift(); this.pulse = 1; } this.pulse = damp(this.pulse, 0, 6, dt); const calm = g.settings.calm; if (on || this.rest > 0.01) { this.rest = damp(this.rest, on && this.layers > 2 ? 1 : 0, 2, dt); if (!calm) shared.uWind.value = 1 + this.rest * (0.5 + this.pulse * 0.9); }
    this.spin = damp(this.spin, on ? 1 : 0, on ? 2 : 1.2, dt); this.plates.forEach((p, i) => { p.rotation.y -= dt * 3.49 * this.spin * (i && this.layers < 3 ? 0 : 1); }); this.lights.forEach((l, i) => { const w = on && this.layers > i % 4 ? 1 : 0, m = l.material as THREE.SpriteMaterial; m.opacity = damp(m.opacity, w * (calm ? 0.6 : 0.25 + this.pulse * 0.75), 9, dt); l.scale.setScalar(0.45 + (calm ? 0.1 : this.pulse * 0.35)); l.position.y = 0.22 + (calm ? 0 : Math.max(0, Math.sin(t * 2 + i * 1.7)) * 0.25 * this.spin); });
    (this.neon.m.material as THREE.MeshBasicMaterial).color.setScalar(0.45 + this.spin * (1 + (calm ? 0 : this.pulse * 0.6))); this.flip = damp(this.flip, 0, 4, dt); this.front.position.y = 0.56 + Math.sin(this.flip * Math.PI) * 0.22;
  }
}
/** A microphone in the clearing. It plays a real voice, and the garden listens. */
export class Singing extends Gift {
  private now: Awaited<ReturnType<Gift['g']['score']['voice']>> = null; private on = false; private lv = 0; private rings: THREE.Mesh[] = []; private glow!: THREE.Sprite; private last = -1; private ping = 0;
  build() {
    const g = this.g, X = 3.5, Z = -3.6, k = this.kit(); k.at(X, 0, Z, -0.8, () => { k.lathe('iron', [[0.19, 0], [0.18, 0.025], [0.03, 0.05], [0.014, 0.08], [0.013, 1.36]], { c: '#3a4052' }, 26); k.ring('brass', 0.018, 0.008, { p: [0, 0.85, 0], r: [Math.PI / 2, 0, 0], c: '#d9b068' }, 16); k.within(new THREE.Matrix4().makeRotationX(0.3).setPosition(0, 1.38, 0), () => { k.soft('metal', 0.095, 0.15, 0.075, { p: [0, 0.075, 0], c: '#dfe4ec' }, 0.035); for (let i = -2; i <= 2; i++) k.soft('brass', 0.008, 0.13, 0.08, { p: [i * 0.018, 0.078, 0], c: '#c9a565' }, 0.003); k.soft('brass', 0.1, 0.014, 0.082, { p: [0, 0.07, 0], c: '#e8cd92' }, 0.005); }); k.tube('dark', [[0, 1.3, -0.03], [0.05, 0.7, -0.06], [0.03, 0.1, -0.1], [0.5, 0.01, -0.3], [1, 0.01, 0.1]], 0.006, { c: '#1c1f2a' }, 30, 5); });
    this.inner.add(k.build()); g.walk.circle(this.frame, X, Z, 0.24); this.glow = halo('#ffd9a0', 1.4, 0.8); this.glow.position.set(X, 1.5, Z); this.inner.add(this.glow); this.lamp([X - 0.5, 2.3, Z + 0.7], '#ffcf96', 14, 9, () => 0.35 + this.lv);
    for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf96').multiplyScalar(1.5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); r.position.set(X, 0.04, Z); this.inner.add(r); this.rings.push(r); }
    this.thing({ id: this.key('mic'), at: [X, 1.42, Z], r: 0.35, near: 4.2, name: this.line('name', 'A microphone'), looks: this.looks(), tap: () => void this.tap() });
  }
  /** Before there is a recording: a live microphone, and nobody pretending to sing. */
  protected looks() { return this.words.voices?.length ? super.looks() : [{ text: this.line('look_waiting', this.line('look', '')) }]; }
  private test() { const s = this.g.score; this.lv = 0.8; this.ping = 4; s.tick(); setTimeout(() => { s.tick(); this.lv = 0.9; }, 260); this.say('waiting'); }
  private async tap() {
    const g = this.g, v = this.words.voices ?? []; if (this.on) { this.now?.stop(); return; } if (!v.length) { this.test(); return; } this.last = (this.last + 1) % v.length; const n = v[this.last]; this.on = true; g.score.hush(0); this.say('before');
    this.now = await g.score.voice(n.data, () => { this.on = false; this.now = null; g.score.hush(1); g.hud.say(n.lines.length ? n.lines : (this.words.say.done ?? [])); this.finish(); }); if (!this.now) { this.on = false; g.score.hush(1); g.hud.say('The recording wouldn’t play on this device.'); }
  }
  protected live(dt: number, t: number, near: number) {
    const l = this.now ? this.now.level() : 0; this.lv = damp(this.lv, l, l > this.lv ? 14 : 3, dt); if (this.on && near > 30) this.now?.stop(); (this.glow.material as THREE.SpriteMaterial).opacity = 0.18 + this.lv * 0.8; this.glow.scale.setScalar(1.1 + this.lv * 1.4);
    this.ping = Math.max(0, this.ping - dt); this.rings.forEach((r, i) => { const p = (t * 0.22 + i / 4) % 1; r.scale.setScalar(0.4 + p * 8); (r.material as THREE.MeshBasicMaterial).opacity = this.on ? (1 - p) * (0.08 + this.lv * 0.8) : (1 - p) * Math.min(1, this.ping) * 0.3; }); if (this.on && !this.g.settings.calm) shared.uWind.value = 1 + this.lv * 1.2;
  }
}
