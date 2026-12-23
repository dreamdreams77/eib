// The companion: a moth made of lit paper. It goes to what you haven't quite noticed yet, and has opinions about nothing.
import * as THREE from 'three';
import { damp } from '../gfx/noise';
import { halo } from './Motes';
export class Moth {
  readonly obj = new THREE.Group(); private wings: THREE.Mesh[] = []; private glow = halo('#ffc879', 0.9, 0.55); private v = new THREE.Vector3(); private t = 0; private trail: THREE.Sprite[] = []; private hist: THREE.Vector3[] = []; private flap = 0;
  constructor(scene: THREE.Scene) {
    const s = new THREE.Shape(); s.moveTo(0, 0.01); s.bezierCurveTo(0.03, 0.1, 0.12, 0.15, 0.17, 0.12); s.bezierCurveTo(0.19, 0.07, 0.14, 0.02, 0.09, 0); s.bezierCurveTo(0.13, -0.03, 0.12, -0.1, 0.07, -0.11); s.bezierCurveTo(0.03, -0.1, 0.01, -0.05, 0, -0.02);
    const g = new THREE.ShapeGeometry(s, 8), c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!; x.fillStyle = '#ffd99a'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#b5662a'; x.lineWidth = 1.6; for (let i = 0; i < 11; i++) { x.beginPath(); x.moveTo(0, 62); x.quadraticCurveTo(50, 62 + (i - 5) * 9, 128, 64 + (i - 5) * 24); x.stroke(); } x.fillStyle = '#8f431c'; x.beginPath(); x.arc(84, 24, 7, 0, 7); x.fill(); x.fillStyle = '#fff3d0'; x.beginPath(); x.arc(84, 24, 3, 0, 7); x.fill();
    const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 0.19, p.getY(i) / 0.27 + 0.45); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, color: new THREE.Color(2.1, 1.8, 1.4), fog: false }); for (const k of [1, -1]) { const w = new THREE.Mesh(g, m); w.rotation.x = -Math.PI / 2; const h = new THREE.Group(); h.add(w); h.scale.x = k; this.wings.push(h as unknown as THREE.Mesh); this.obj.add(h); }
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.07, 3, 6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#6b3a1c' })); this.obj.add(body, this.glow); scene.add(this.obj);
    for (let i = 0; i < 9; i++) { const q = halo('#ffb860', 0.13 * (1 - i / 11), 0.45 * (1 - i / 9)); this.trail.push(q); scene.add(q); }
  }
  update(dt: number, want: THREE.Vector3, resting: boolean, calm: boolean) {
    this.t += dt; const wob = calm ? 0.2 : 1, target = want.clone().add(new THREE.Vector3(Math.sin(this.t * 1.3) * 0.16, Math.sin(this.t * 2.1) * 0.1, Math.cos(this.t * 1.1) * 0.16).multiplyScalar(resting ? 0.35 * wob : wob)); const d = target.sub(this.obj.position), l = d.length();
    if (l > 26) { this.obj.position.copy(want); this.v.set(0, 0, 0); } this.v.addScaledVector(d, dt * 5.5).multiplyScalar(Math.exp(-dt * 3.1)); this.obj.position.addScaledVector(this.v, dt);
    const sp = this.v.length(); if (sp > 0.12) { const y = Math.atan2(this.v.x, this.v.z); let q = y - this.obj.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); this.obj.rotation.y += q * Math.min(1, dt * 5); }
    this.flap += dt * (resting ? 3 : 15 + sp * 3); const a = resting ? 0.75 + Math.sin(this.flap) * 0.28 : Math.sin(this.flap) * 0.95 + 0.15; this.wings[0].rotation.z = damp(this.wings[0].rotation.z, a, 40, dt); this.wings[1].rotation.z = -this.wings[0].rotation.z;
    this.hist.unshift(this.obj.position.clone()); if (this.hist.length > 60) this.hist.pop(); this.trail.forEach((s, i) => { const h = this.hist[Math.min(this.hist.length - 1, (i + 1) * 5)]; s.position.copy(h); s.position.y -= i * 0.012; s.visible = sp > 0.3; });
  }
}
