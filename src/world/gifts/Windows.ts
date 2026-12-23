// Two small rooms, a long way apart on the same stand, and one moon on an arm.
import * as THREE from 'three';
import { damp } from '../../gfx/noise';
import { halo } from '../Motes';
import { Gift } from './Gift';

const AT: [number, number] = [7.4, 7.2], RY = Math.PI + 0.8, N = 7;
export class Windows extends Gift {
  private moon!: THREE.Group; private panes: THREE.Mesh[] = []; private glows: THREE.Sprite[] = []; private lit = [0, 0]; private a = 0; private way = 1;
  build() {
    const g = this.g, k = this.kit(), inv = new THREE.Group(); inv.position.set(AT[0], 0, AT[1]); inv.rotation.y = RY; this.inner.add(inv);
    k.soft('planks', 2.7, 0.07, 0.62, { p: [0, 0.86, 0], c: '#54382c' }, 0.02); for (const x of [-1.15, 1.15]) k.lathe('planks', [[0.12, 0], [0.1, 0.05], [0.045, 0.12], [0.07, 0.4], [0.04, 0.68], [0.09, 0.82]], { p: [x, 0, 0], c: '#4a3026' }, 16); k.bar('planks', { x: -1.15, y: 0.2, z: 0 }, { x: 1.15, y: 0.2, z: 0 }, 0.025, { c: '#4a3026' }, 8);
    for (const s of [-1, 1]) k.at(s * 1.02, 0.895, 0, 0, () => {
      // Each room is open at the front: a bed, a lamp left off, and a window that takes up most of the wall.
      const w = s < 0 ? '#5a6fa8' : '#a8697a'; k.soft('smoothed', 0.5, 0.02, 0.4, { p: [0, 0.01, 0], c: '#6e4a36' }, 0.005); k.soft('smoothed', 0.02, 0.4, 0.4, { p: [s * 0.25, 0.2, 0], c: w }, 0.005); k.soft('smoothed', 0.5, 0.11, 0.02, { p: [0, 0.055, -0.2], c: w }, 0.005); k.soft('smoothed', 0.5, 0.05, 0.02, { p: [0, 0.385, -0.2], c: w }, 0.005); for (const x of [-0.21, 0.21]) k.soft('smoothed', 0.08, 0.4, 0.02, { p: [x, 0.2, -0.2], c: w }, 0.005);
      for (const x of [-0.17, 0, 0.17]) k.box('planks', 0.012, 0.25, 0.02, { p: [x, 0.235, -0.19], c: '#f3e6cf' }); for (const y of [0.112, 0.235, 0.358]) k.box('planks', 0.35, 0.012, 0.02, { p: [0, y, -0.19], c: '#f3e6cf' }); k.soft('planks', 0.17, 0.05, 0.27, { p: [s * 0.13, 0.05, 0.03], c: '#8a5c3c' }, 0.01); k.soft('fabric', 0.165, 0.035, 0.2, { p: [s * 0.13, 0.085, 0.06], c: s < 0 ? '#e0a13c' : '#7fb8a8' }, 0.015); k.soft('fabric', 0.12, 0.03, 0.055, { p: [s * 0.13, 0.088, -0.07], c: '#fff4e2' }, 0.014);
      // Someone at the window, small enough to be anybody.
      k.lathe('fabric', [[0.036, 0], [0.034, 0.06], [0.018, 0.105], [0, 0.11]], { p: [-s * 0.07, 0.02, -0.11], c: s < 0 ? '#39425e' : '#c98a5e' }, 12); k.ball('fabric', 0.022, { p: [-s * 0.07, 0.146, -0.112], c: s < 0 ? '#8c8c94' : '#5c3b2a' }, 10);
    });
    k.ring('brass', 1.02, 0.009, { p: [0, 1.0, -0.36], c: '#c9a05a' }, 60, Math.PI); for (let i = 0; i < N; i++) { const a = Math.PI - ((i + 0.5) / N) * Math.PI; k.ball('brass', 0.017, { p: [Math.cos(a) * 1.02, 1 + Math.sin(a) * 1.02, -0.36], c: '#f0d090' }, 8); } inv.add(k.build()); g.walk.box(this.frame, AT[0], AT[1], 2.7, 0.7, undefined, -RY);
    this.panes = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.25), new THREE.MeshBasicMaterial({ color: '#0a1030' })); m.position.set(s * 1.02, 1.13, -0.197); inv.add(m); const h = halo('#b9ccff', 0.95, 0.8); h.position.set(s * 1.02, 1.13, 0.02); inv.add(h); this.glows.push(h); return m; });
    this.moon = this.part(q => { q.ball('glow', 0.105, { c: '#fff3d0', glow: 1.7 }, 26); for (const [x, y, r] of [[-0.03, 0.03, 0.03], [0.035, -0.01, 0.022], [-0.005, -0.045, 0.018]]) q.ball('glow', r, { p: [x, y, Math.sqrt(0.0112 - x * x - y * y) - r * 0.82], c: '#ffe0ac', glow: 1.25 }, 10); }, inv, false); this.moon.add(halo('#dfe6ff', 0.9, 0.8)); if (this.done) this.setDial(3); this.a = this.dial(); this.lamp([AT[0] - 0.9, 2.1, AT[1] - 0.9], '#cfdcff', 8, 7, () => 0.5 + (this.lit[0] + this.lit[1]) * 0.25);
    this.thing({ id: this.key('moon'), at: [AT[0], 1.7, AT[1]], follow: this.moon, r: 0.42, near: 5, name: this.line('name', 'A small moon'), looks: this.looks(), tap: () => this.tap() });
  }
  private tap() {
    const g = this.g; let i = this.dial() + this.way; if (i < 0 || i >= N) { this.way *= -1; i = this.dial() + this.way; } this.setDial(i); g.score.bell(60 + [0, 2, 4, 7, 9, 12, 14][i], 0.07);
    if (i === 3) { g.score.understood(); if (this.finish()) this.say('done'); else this.say('again'); } else this.say(i < 3 ? 'left' : 'right');
  }
  protected live(dt: number, t: number) {
    const i = this.dial(); this.a = damp(this.a, i, 3, dt); const a = Math.PI - ((this.a + 0.5) / N) * Math.PI; this.moon.position.set(Math.cos(a) * 1.02, 1 + Math.sin(a) * 1.02 + Math.sin(t * 0.7) * 0.006, -0.36);
    [i <= 3, i >= 3].forEach((on, q) => { this.lit[q] = damp(this.lit[q], on ? 1 : 0, 2.4, dt); (this.panes[q].material as THREE.MeshBasicMaterial).color.set('#0a1030').lerp(new THREE.Color('#dfe8ff').multiplyScalar(1.5), this.lit[q]); (this.glows[q].material as THREE.SpriteMaterial).opacity = this.lit[q] * 0.55; });
  }
}
