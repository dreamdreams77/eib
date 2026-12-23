// A book with nothing written in it. The record is being kept somewhere else: on the ground, behind you.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from '../../gfx/noise';
import { Gift } from './Gift';

const AT: [number, number] = [-10.2, 1.35], MAX = 140, NEED = 9;
export class Footsteps extends Gift {
  private steps: { x: number; z: number; s: number; g: number }[] = []; private last: THREE.Vector3 | null = null; private mesh!: THREE.InstancedMesh; private r = rng(143); private m = new THREE.Matrix4();
  build() {
    const g = this.g, k = this.kit(), [X, Z] = AT; k.at(X, 0, Z, Math.PI, () => {
      k.lathe('planks', [[0.24, 0], [0.2, 0.05], [0.06, 0.12], [0.05, 0.5], [0.08, 0.62], [0.05, 0.74], [0.07, 0.98]], { c: '#8a6146' }, 18); k.within(new THREE.Matrix4().makeRotationX(0.42).setPosition(0, 1.03, 0), () => { k.soft('planks', 0.66, 0.03, 0.46, { c: '#94694a' }, 0.01); k.soft('planks', 0.66, 0.05, 0.025, { p: [0, 0.03, 0.225], c: '#7d5636' }, 0.008); k.soft('fabric', 0.58, 0.014, 0.4, { p: [0, 0.022, 0], c: '#7f4a5c' }, 0.004);
        for (const s of [-1, 1]) { const page = new THREE.PlaneGeometry(0.27, 0.36, 12, 1).rotateX(-Math.PI / 2), a = page.attributes.position; for (let i = 0; i < a.count; i++) { const u = (a.getX(i) * s + 0.135) / 0.27; a.setY(i, 0.032 + Math.sin(Math.min(1, u * 1.25) * Math.PI) * 0.026); } page.computeVertexNormals(); k.add('smoothed', page, { p: [s * 0.137, 0, 0], c: '#fff6e2' }); } k.tube('fabric', [[0.004, 0.036, -0.19], [0, 0.04, 0], [0.03, 0.05, 0.2], [0.05, -0.05, 0.27]], 0.004, { c: '#c9503c' }, 18, 4); }); }); this.inner.add(k.build()); g.walk.circle(this.frame, X, Z, 0.34);
    const parts: THREE.BufferGeometry[] = [], tint = (q: THREE.BufferGeometry, c: string, b = 1) => { const n = q.toNonIndexed(), col = new Float32Array(n.attributes.position.count * 3), cc = new THREE.Color(c).multiplyScalar(b); for (let i = 0; i < col.length; i += 3) col.set([cc.r, cc.g, cc.b], i); n.setAttribute('color', new THREE.BufferAttribute(col, 3)); n.deleteAttribute('uv'); parts.push(n); };
    tint(new THREE.CylinderGeometry(0.006, 0.009, 0.24, 5).translate(0, 0.12, 0), '#4f8f52'); for (let i = 0; i < 6; i++) tint(new THREE.SphereGeometry(0.036, 8, 6).scale(1, 0.32, 0.62).rotateZ(0.35).translate(0.043, 0.012, 0).rotateY((i / 6) * 6.283).translate(0, 0.24, 0), '#ffffff'); tint(new THREE.SphereGeometry(0.019, 8, 6).translate(0, 0.256, 0), '#ffc44a', 1.6); for (const a of [0.4, 3.3]) tint(new THREE.SphereGeometry(0.045, 6, 5).scale(1, 0.12, 0.4).rotateZ(0.5).translate(0.04, 0.04, 0).rotateY(a), '#5f9f58');
    this.mesh = new THREE.InstancedMesh(mergeGeometries(parts)!, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }), MAX); this.mesh.count = 0; this.mesh.castShadow = true; this.mesh.frustumCulled = false; for (let i = 0; i < MAX; i++) this.mesh.setColorAt(i, new THREE.Color(['#ffd6e8', '#ffffff', '#d9c8ff', '#ffe9b8', '#ffc0b0'][i % 5])); this.inner.add(this.mesh);
    this.thing({ id: this.key('book'), at: [X, 1.08, Z], r: 0.45, near: 4, name: this.line('name', 'An open book'), looks: this.looks(), tap: () => { this.setDial(1, 'read'); this.say(this.done ? 'after' : 'book'); } });
  }
  protected live(dt: number, _t: number, near: number) {
    const p = this.player; if (near < 19) { if (!this.last) this.last = p.clone(); if (Math.hypot(p.x - this.last.x, p.z - this.last.z) > 0.85) { const s = this.steps.length % 2 ? 1 : -1, dx = p.x - this.last.x, dz = p.z - this.last.z, l = Math.hypot(dx, dz); for (let q = 0; q < 2; q++) this.steps.push({ x: this.last.x - (dz / l) * (0.2 + this.r() * 0.35) * (q ? -s : s), z: this.last.z + (dx / l) * (0.2 + this.r() * 0.35) * (q ? -s : s), s: 0.75 + this.r() * 0.7, g: 0 }); if (this.steps.length > MAX) this.steps.splice(0, 2); this.last.copy(p); } } else this.last = null;
    const f = this.g.player.forward, w = this.l(new THREE.Vector3(this.g.player.pos.x + f.x, 0, this.g.player.pos.z + f.z)).sub(p), fl = Math.hypot(w.x, w.z) || 1; let seen = 0, up = 0;
    this.steps.forEach((s, i) => { const dx = s.x - p.x, dz = s.z - p.z, d = Math.hypot(dx, dz), look = (dx * w.x + dz * w.z) / (d * fl || 1); if (s.g > 0 || (d > 1.6 && look < 0.45)) s.g = Math.min(1, s.g + dt * 1.4); if (s.g > 0.5) { up++; if (look > 0.72 && d < 12) seen++; } const e = s.g * s.g * (3 - 2 * s.g) * s.s; this.mesh.setMatrixAt(i, this.m.makeRotationY(i * 2.4).scale(new THREE.Vector3(e, e, e)).setPosition(s.x, -0.03, s.z)); }); this.mesh.count = this.steps.length; this.mesh.instanceMatrix.needsUpdate = true;
    if (!this.done && this.dial('read') && up >= NEED && seen >= 6 && !this.g.hud.talking && this.finish()) { this.g.score.understood(); this.say('done'); }
  }
}
