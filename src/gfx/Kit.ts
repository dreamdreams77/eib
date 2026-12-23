// A builder that collects shaped pieces and merges them to one mesh per material. Surfaces are mapped in metres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Layer, material, metresOf, type MatName } from './materials';

export interface Put { p?: [number, number, number]; r?: [number, number, number]; s?: number | [number, number, number]; c?: string | number | THREE.Color; glow?: number; uv?: boolean; m?: THREE.Matrix4 }
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();

export class Kit {
  private bins = new Map<MatName, THREE.BufferGeometry[]>();
  /** Everything added is placed under this transform as well. */
  frame = new THREE.Matrix4();
  constructor(public layer?: Layer) {}
  within(m: THREE.Matrix4, f: () => void) { const old = this.frame; this.frame = old.clone().multiply(m); f(); this.frame = old; return this; }
  at(x: number, y: number, z: number, ry: number, f: () => void, s = 1) { return this.within(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)), f); }

  add(mat: MatName, g0: THREE.BufferGeometry, o: Put = {}) {
    let g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (o.m) M.copy(o.m); else { E.set(...(o.r ?? [0, 0, 0])); S.setScalar(1); if (typeof o.s === 'number') S.setScalar(o.s); else if (o.s) S.set(...o.s); M.compose(P.set(...(o.p ?? [0, 0, 0])), Q.setFromEuler(E), S); }
    g.applyMatrix4(M); const pos = g.attributes.position, nor = g.attributes.normal, n = pos.count;
    const uv = new Float32Array(n * 2), k = 1 / metresOf(mat);
    if (o.uv && g.attributes.uv) uv.set(g.attributes.uv.array as Float32Array);
    else for (let i = 0; i < n; i += 3) {
      // Box mapping per triangle, before the frame is applied, so models keep full-size detail.
      const nx = Math.abs(nor.getX(i) + nor.getX(i + 1) + nor.getX(i + 2)), ny = Math.abs(nor.getY(i) + nor.getY(i + 1) + nor.getY(i + 2)), nz = Math.abs(nor.getZ(i) + nor.getZ(i + 1) + nor.getZ(i + 2));
      for (let j = i; j < i + 3; j++) { const x = pos.getX(j) * k, y = pos.getY(j) * k, z = pos.getZ(j) * k; if (ny >= nx && ny >= nz) { uv[j * 2] = x; uv[j * 2 + 1] = z; } else if (nx >= nz) { uv[j * 2] = z; uv[j * 2 + 1] = y; } else { uv[j * 2] = x; uv[j * 2 + 1] = y; } }
    }
    g.applyMatrix4(this.frame);
    C.set(o.c ?? '#ffffff').multiplyScalar(o.glow ?? 1); const col = new Float32Array(n * 3); for (let i = 0; i < n; i++) { col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', g.attributes.position); out.setAttribute('normal', g.attributes.normal); out.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); out.setAttribute('color', new THREE.BufferAttribute(col, 3));
    let b = this.bins.get(mat); if (!b) this.bins.set(mat, (b = [])); b.push(out); return this;
  }
  box(mat: MatName, w: number, h: number, d: number, o?: Put) { return this.add(mat, new THREE.BoxGeometry(w, h, d), o); }
  /** A box with softened edges, for anything seen up close. */
  soft(mat: MatName, w: number, h: number, d: number, o?: Put, r = 0.02) { return this.add(mat, new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), o); }
  cyl(mat: MatName, r1: number, r2: number, h: number, o?: Put, seg = 14, open = false) { return this.add(mat, new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), o); }
  ball(mat: MatName, r: number, o?: Put, seg = 14) { return this.add(mat, new THREE.SphereGeometry(r, seg, Math.ceil(seg * 0.7)), o); }
  ring(mat: MatName, r: number, t: number, o?: Put, seg = 32, arc = Math.PI * 2) { return this.add(mat, new THREE.TorusGeometry(r, t, 6, seg, arc), o); }
  tube(mat: MatName, pts: [number, number, number][], r: number, o?: Put, seg = 0, sides = 6) { return this.add(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg || pts.length * 5, r, sides), o); }
  lathe(mat: MatName, profile: [number, number][], o?: Put, seg = 24) { return this.add(mat, new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), seg), o); }
  /** A straight bar between two points. */
  bar(mat: MatName, a: THREE.Vector3Like, b: THREE.Vector3Like, r: number, o: Put = {}, seg = 6) {
    const A = new THREE.Vector3().copy(a as THREE.Vector3), d = new THREE.Vector3().copy(b as THREE.Vector3).sub(A), l = d.length();
    return this.add(mat, new THREE.CylinderGeometry(r, r, l, seg), { ...o, m: new THREE.Matrix4().compose(A.addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)) });
  }
  build(o: { shadow?: boolean; receive?: boolean } = {}): THREE.Group {
    const g = new THREE.Group();
    for (const [name, list] of this.bins) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false)!, material(name, this.layer)); const clear = name === 'glass' || name === 'crystal' || name === 'glow';
      mesh.castShadow = !clear && o.shadow !== false; mesh.receiveShadow = !clear && o.receive !== false; if (name === 'glass' || name === 'crystal') mesh.renderOrder = 5;
      g.add(mesh); for (const x of list) x.dispose();
    }
    this.bins.clear(); if (this.layer) { this.layer.objects.push(g); g.visible = false; } return g;
  }
}
