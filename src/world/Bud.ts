// A large flower that can open and close by degrees.
import * as THREE from 'three';
import { patch } from '../gfx/materials';
const petal = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const p = new THREE.PlaneGeometry(1, 1, 8, 12), a = p.attributes.position, c = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { const x = a.getX(i) * 2, v = a.getY(i) + 0.5, w = 0.36 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + v * 0.93)), 0.72) * (1.1 - v * 0.25); a.setXYZ(i, x * w, v, -0.17 * (1 - x * x) * Math.sin(v * 2.6) + Math.pow(v, 4) * 0.2 + 0.02 * Math.sin(x * 9 + v * 5) * v); const vein = 0.86 + 0.14 * Math.cos(x * 16) * (1 - v), l = (0.42 + v * 0.62) * vein; c[i * 3] = l; c[i * 3 + 1] = l * (0.72 + v * 0.3); c[i * 3 + 2] = l * (0.85 + v * 0.15); } p.setAttribute('color', new THREE.BufferAttribute(c, 3)); p.computeVertexNormals(); return (g = p); }; })();
export class Bud {
  readonly g = new THREE.Group(); private mesh: THREE.InstancedMesh; private at = -1; readonly glow: THREE.MeshStandardMaterial; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler();
  constructor(color: string, private size: number, private rows = [6, 6, 5]) { this.glow = patch(new THREE.MeshStandardMaterial({ color, vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, emissive: color, emissiveIntensity: 0.1 }), {}); this.mesh = new THREE.InstancedMesh(petal(), this.glow, rows.reduce((a, b) => a + b)); this.mesh.castShadow = true; this.mesh.frustumCulled = false; this.g.add(this.mesh); this.set(0); }
  /** 0 is a closed bud, 1 fully open. */
  set(o: number) {
    if (Math.abs(o - this.at) < 0.002) return; this.at = o; let i = 0; this.rows.forEach((n, r) => { for (let k = 0; k < n; k++, i++) { const a = ((k + r * 0.5) / n) * Math.PI * 2, tilt = -0.06 + o * (1.18 - r * 0.36), s = this.size * (1 - r * 0.17); this.e.set(tilt, a, 0, 'YXZ'); this.q.setFromEuler(this.e); this.m.compose(new THREE.Vector3(Math.sin(a) * 0.05 * this.size * (1 - r * 0.25), r * 0.03 * this.size, Math.cos(a) * 0.05 * this.size * (1 - r * 0.25)), this.q, new THREE.Vector3(s * (0.8 + o * 0.45), s, s)); this.mesh.setMatrixAt(i, this.m); } }); this.mesh.instanceMatrix.needsUpdate = true; this.glow.emissiveIntensity = 0.08 + o * 0.42;
  }
  get open() { return this.at; }
}
