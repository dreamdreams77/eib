// A pot on a small stove. Everything it needs is heat, then less heat, then to be left alone.
import * as THREE from 'three';
import { halo } from '../Motes';
import { damp } from '../../gfx/noise';
import { Gift } from './Gift';

const AT: [number, number] = [7.1, -1.7], TOP = 0.92;
/** cold, coming to the boil, boiling, lid on and low, heat off and resting, ready, open */
const enum Pot { Cold, Warming, Boiling, Low, Rest, Ready, Open }
export class Rice extends Gift {
  private s = Pot.Cold; private t = 0; private lid!: THREE.Group; private rice!: THREE.Group; private fire!: THREE.Sprite; private steam: THREE.Sprite[] = []; private damp = 0; private heat = 0; private peeks = 0;
  build() {
    const g = this.g, k = this.kit(), f = this.frame;
    k.at(AT[0], 0, AT[1], -Math.PI / 2, () => {
      k.soft('metal', 0.86, 0.62, 0.62, { p: [0, 0.52, 0], c: '#2d3444' }, 0.05); k.soft('iron', 0.94, 0.06, 0.7, { p: [0, TOP - 0.06, 0], c: '#4b5262' }, 0.02); k.ring('iron', 0.2, 0.014, { p: [0, TOP - 0.02, 0.02], r: [Math.PI / 2, 0, 0], c: '#8b94a6' }); for (const x of [-0.34, 0.34]) for (const z of [-0.22, 0.22]) k.lathe('iron', [[0.03, 0], [0.045, 0.03], [0.022, 0.1], [0.045, 0.24]], { p: [x, 0, z], c: '#30343f' }, 10);
      k.soft('iron', 0.42, 0.3, 0.03, { p: [0, 0.52, 0.32], c: '#3c4352' }, 0.03); for (let i = 0; i < 4; i++) k.soft('glow', 0.26, 0.022, 0.01, { p: [0, 0.45 + i * 0.05, 0.338], c: '#ff8a3c', glow: 1.5 }, 0.004); k.ball('brass', 0.022, { p: [0.25, 0.52, 0.34], c: '#e2bb70' }, 10); k.cyl('iron', 0.075, 0.075, 2.7, { p: [0, 2.2, -0.2], c: '#343a48' }, 16); k.ring('brass', 0.08, 0.012, { p: [0, 1.2, -0.2], r: [Math.PI / 2, 0, 0], c: '#caa25a' }, 20);
      k.lathe('metal', [[0, 0], [0.165, 0], [0.178, 0.02], [0.18, 0.17], [0.19, 0.18], [0.186, 0.188], [0.17, 0.178], [0.168, 0.03], [0, 0.026]], { p: [0, TOP - 0.02, 0.02], c: '#c96a4a' }, 34); for (const s of [-1, 1]) k.tube('metal', [[s * 0.178, TOP + 0.1, -0.03], [s * 0.225, TOP + 0.115, 0.02], [s * 0.178, TOP + 0.1, 0.07]], 0.011, { c: '#a9553a' }, 12);
      k.cyl('metal', 0.04, 0.034, 0.075, { p: [0.33, TOP + 0.02, 0.18], c: '#dfe5ea' }, 18); k.cyl('metal', 0.034, 0.03, 0.055, { p: [0.33, TOP + 0.01, 0.05], c: '#dfe5ea' }, 18);
      k.bar('planks', { x: -0.36, y: TOP - 0.012, z: 0.24 }, { x: -0.29, y: TOP - 0.012, z: -0.12 }, 0.011, { c: '#c79460' }, 8); k.ball('planks', 0.036, { p: [-0.285, TOP - 0.008, -0.15], s: [0.85, 0.3, 1.25], c: '#c79460' }, 10);
    }); this.inner.add(k.build()); g.walk.box(f, AT[0], AT[1], 0.62, 0.94);
    const pot = [AT[0] - 0.02, TOP, AT[1]] as const; this.rice = this.part(q => { q.lathe('fabric', [[0, 0.028], [0.1, 0.022], [0.166, 0]], { c: '#fff9ec', glow: 2.6 }, 26); for (let i = 0; i < 90; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * 0.155; q.ball('smoothed', 0.0095, { p: [Math.cos(a) * d, 0.028 - d * d * 0.8 + Math.random() * 0.004, Math.sin(a) * d], s: [0.55, 0.55, 1.7], r: [0, Math.random() * 6, 0], c: '#fffaf0', glow: 1.7 }, 5); } }, this.inner, false); this.rice.position.set(pot[0], TOP + 0.06, pot[2]);
    this.lid = this.part(q => { q.lathe('metal', [[0.19, 0], [0.18, 0.018], [0.1, 0.045], [0, 0.055]], { c: '#c96a4a' }, 34); q.lathe('brass', [[0.012, 0.05], [0.012, 0.07], [0.028, 0.082], [0.022, 0.1], [0, 0.104]], { c: '#e2bb70' }, 14); });
    this.fire = halo('#ff7a2a', 1.1, 1); this.fire.position.set(AT[0] - 0.34, 0.55, AT[1]); for (let i = 0; i < 9; i++) { const s = halo('#cfd8ff', 0.3, 0.55); this.steam.push(s); this.inner.add(s); } this.inner.add(this.fire); this.lamp([AT[0] - 0.9, 1.1, AT[1]], '#ff9a4a', 9, 6, () => this.heat);
    if (this.done) this.s = Pot.Open; this.place(1);
    this.thing({ id: this.key('pot'), at: [pot[0], TOP + 0.12, pot[2]], r: 0.36, near: 3.6, name: this.line('name', 'A pot'), looks: this.looks(), tap: () => this.tap() });
  }
  private place(k: number) { const open = this.s <= Pot.Boiling || this.s === Pot.Open, x = AT[0] - 0.02 + (open ? 0.12 : 0), y = TOP + (open ? 0.02 : 0.168), z = AT[1] + (open ? -0.32 : 0); this.lid.position.lerp(new THREE.Vector3(x, y, z), k); this.lid.rotation.z = damp(this.lid.rotation.z, open ? 0.5 : 0, 6, k); }
  private go(s: Pot, words: string) { this.s = s; this.t = 0; this.say(words); }
  private tap() {
    const g = this.g; switch (this.s) {
      case Pot.Cold: g.score.click(); this.go(Pot.Warming, 'start'); break;
      case Pot.Warming: this.say('watched'); break;
      case Pot.Boiling: g.score.turn(); this.go(Pot.Low, 'low'); break;
      case Pot.Low: case Pot.Rest: g.score.no(); this.say(this.peeks++ % 2 ? 'peek2' : 'peek'); this.t = Math.max(0, this.t - 2); break;
      case Pot.Ready: g.score.understood(); this.go(Pot.Open, 'done'); this.finish(); break;
      case Pot.Open: if (this.has('after')) this.say('after'); this.s = Pot.Cold; break;
    }
  }
  protected live(dt: number, t: number) {
    this.t += dt; if (this.s === Pot.Warming && this.t > 5) { this.g.score.bubble(); this.go(Pot.Boiling, 'boil'); } if (this.s === Pot.Low && this.t > 12) { this.g.score.bell(76, 0.07); this.go(Pot.Rest, 'rest'); } if (this.s === Pot.Rest && this.t > 10) { this.g.score.bell(79, 0.07); this.g.score.bell(84, 0.05, this.g.score.now + 0.2); this.go(Pot.Ready, 'ready'); }
    const want = [0.12, 0.8, 1, 0.35, 0.06, 0.06, 0.1][this.s]; this.heat = damp(this.heat, want, 2, dt); (this.fire.material as THREE.SpriteMaterial).opacity = this.heat * (0.55 + 0.08 * Math.sin(t * 11) * Math.sin(t * 7)); this.damp = damp(this.damp, [0, 0.25, 1, 0.22, 0.12, 0.12, 0.75][this.s], 1.6, dt); this.steam.forEach((s, i) => { const p = (t * 0.32 + i / 9) % 1; s.position.set(AT[0] - 0.02 + Math.sin(t * 0.9 + i * 2.2) * 0.09 * p, TOP + 0.14 + p * 0.75, AT[1] + Math.cos(t * 0.7 + i * 1.7) * 0.09 * p); s.scale.setScalar(0.13 + p * 0.3); (s.material as THREE.SpriteMaterial).opacity = this.damp * 0.3 * Math.sin(p * Math.PI); }); this.place(1 - Math.exp(-dt * 6)); if (this.s === Pot.Boiling || this.s === Pot.Low) this.lid.rotation.x = Math.sin(t * 31) * 0.012; this.rice.visible = this.s === Pot.Open || this.s === Pot.Cold; this.rice.position.y = TOP + (this.s === Pot.Open ? 0.1 : 0.03);
  }
}
