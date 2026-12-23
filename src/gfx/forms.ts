// Larger shapes shared by the places: islands, trees, domes, arches, bookshelves.
import * as THREE from 'three';
import { Kit, type Put } from './Kit';
import { hash, rng, smooth, tfbm, type Rng } from './noise';
import type { Foliage } from './foliage';
import type { MatName } from './materials';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

/** A floating island: walkable top at y = 0 and a torn rock root below. */
export function island(kit: Kit, R: number, seed: number, top: { mat: MatName; c: string; rim: string; inner?: { r: number; mat: MatName; c: string }; bare?: boolean }, depth = 15) {
  const N = 72, edge = (a: number) => R * (0.95 + 0.1 * tfbm(a / TAU, 0.3, 6, seed, 3));
  const g = new THREE.BufferGeometry(), rings = 9, pos: number[] = [], idx: number[] = [];
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, r = (top.inner ? top.inner.r + (edge(a) - top.inner.r) * (j / rings) : edge(a) * (j / rings)), fall = smooth(0.84, 1, r / edge(a)); pos.push(Math.sin(a) * r, -0.07 - fall * 0.7 + (r > 14 ? (tfbm(((Math.sin(a) * r) / 50 + 1) % 1, ((Math.cos(a) * r) / 50 + 1) % 1, 10, seed, 2) - 0.5) * 0.16 * (1 - fall) : 0), Math.cos(a) * r); }
  for (let j = 0; j < rings; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); if (!top.bare) kit.add(top.mat, g, { c: top.c });
  if (top.inner) kit.add(top.inner.mat, new THREE.CircleGeometry(top.inner.r + 0.02, 64).rotateX(-Math.PI / 2), { c: top.inner.c });
  const h = new THREE.BufferGeometry(), p2: number[] = [], i2: number[] = [], L = 16;
  for (let j = 0; j <= L; j++) for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, t = j / L, u = a / TAU, sp = tfbm(u, t * 0.4, 9, seed + 5, 4, 3), hang = 0.35 + 0.95 * tfbm(u, 0.1, 11, seed + 9, 3); const r = edge(a) * (Math.pow(1 - t, 0.62) * (0.8 + sp * 0.4) + 0.02 * (1 - t)) * (j === 0 ? 1 / (0.8 + sp * 0.4) / 1.02 : 1); p2.push(Math.sin(a) * r, -0.7 - t * depth * hang, Math.cos(a) * r); }
  for (let j = 0; j < L; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; i2.push(a, b, a + 1, b, b + 1, a + 1); }
  h.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); h.setIndex(i2); h.computeVertexNormals(); kit.add('rock', h, { c: top.rim });
}

export interface TreeOpt { h: number; r: number; seed: number; c: string; splits?: number; spread?: number; levels?: number; lift?: number; pale?: number; twist?: number; roots?: number; mat?: MatName }
/** Grows a trunk and branches. Returns branch tips and points along the outer limbs for leaves and lamps. */
export function tree(kit: Kit, x: number, y: number, z: number, o: TreeOpt): { tips: THREE.Vector3[]; limbs: THREE.Vector3[] } {
  const r = rng(o.seed), tips: THREE.Vector3[] = [], limbs: THREE.Vector3[] = [], levels = o.levels ?? 4, mat = o.mat ?? 'bark';
  const grow = (from: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, lv: number) => {
    const n = 5, pts = [from.clone()], d = dir.clone(), p = from.clone();
    for (let i = 0; i < n; i++) { d.x += (r() - 0.5) * (o.twist ?? 0.35); d.z += (r() - 0.5) * (o.twist ?? 0.35); d.y += (o.lift ?? 0.08) * (lv ? 1 : 0.3); d.normalize(); p.addScaledVector(d, len / n); pts.push(p.clone()); if (lv >= levels - 2) limbs.push(p.clone()); }
    const curve = new THREE.CatmullRomCurve3(pts), seg = lv === 0 ? 12 : 6, sides = Math.max(4, 11 - lv * 2), g = new THREE.TubeGeometry(curve, seg, rad, sides), pa = g.attributes.position, end = lv === levels - 1 ? 0.25 : 0.62;
    for (let i = 0; i <= seg; i++) { const t = i / seg, c = curve.getPointAt(t); let k = 1 + (end - 1) * t; if (lv === 0) k *= 1 + 0.85 * Math.pow(1 - t, 5); for (let j = 0; j <= sides; j++) { const q = i * (sides + 1) + j, bump = lv < 2 ? 1 + 0.16 * Math.sin((j / sides) * TAU * 3 + t * 5) * (1 - t * 0.5) : 1; pa.setXYZ(q, c.x + (pa.getX(q) - c.x) * k * bump, c.y + (pa.getY(q) - c.y) * k, c.z + (pa.getZ(q) - c.z) * k * bump); } }
    g.computeVertexNormals(); kit.add(mat, g, { c: o.c, glow: o.pale ?? 1 });
    if (lv === levels - 1) { tips.push(p.clone()); return; }
    const m = (o.splits ?? 3) + (r() > 0.6 ? 1 : 0), a0 = r() * TAU;
    for (let i = 0; i < m; i++) { const a = a0 + (i / m) * TAU + (r() - 0.5) * 0.7, sp = (o.spread ?? 0.85) * (0.7 + r() * 0.6), nd = d.clone().multiplyScalar(1).add(V(Math.cos(a) * sp, 0.12, Math.sin(a) * sp)).normalize(), t = i === 0 ? 1 : 0.62 + r() * 0.36; grow(curve.getPointAt(t), nd, len * (0.6 + r() * 0.22), rad * end * (0.72 - i * 0.04), lv + 1); }
  };
  grow(V(x, y, z), V((r() - 0.5) * 0.2, 1, (r() - 0.5) * 0.2).normalize(), o.h * 0.42, o.r, 0);
  for (let i = 0; i < (o.roots ?? 7); i++) { const a = (i / (o.roots ?? 7)) * TAU + r() * 0.5, l = o.r * (2 + r() * 2.4); kit.tube(mat, [[x + Math.cos(a) * o.r * 0.6, y + o.r * 1.5, z + Math.sin(a) * o.r * 0.6], [x + Math.cos(a) * o.r * 1.5, y + o.r * 0.45, z + Math.sin(a) * o.r * 1.5], [x + Math.cos(a + 0.25) * l, y + 0.04, z + Math.sin(a + 0.25) * l], [x + Math.cos(a + 0.4) * l * 1.3, y - 0.2, z + Math.sin(a + 0.4) * l * 1.3]], o.r * 0.26, { c: o.c, glow: o.pale ?? 1 }, 12); }
  return { tips, limbs };
}
/** A tall conifer trunk with drooping tiers. */
export function conifer(kit: Kit, fo: Foliage, x: number, z: number, h: number, seed: number, c: string, bark: string, bare = 0.3) {
  const r = rng(seed); kit.cyl('bark', 0.09, 0.34 * h / 14, h, { p: [x, h / 2 - 0.2, z], c: bark, r: [(r() - 0.5) * 0.03, 0, (r() - 0.5) * 0.03] }, 9, true); const col = new THREE.Color(c);
  for (let i = 0, y = h * bare; y < h; y += h * 0.045, i++) { const w = (1 - (y / h - bare) / (1 - bare)) * h * 0.21 + 0.5; for (let k = 0; k < 4; k++) { const a = r() * TAU; fo.add('needle', { p: { x: x + Math.cos(a) * w * 0.42, y, z: z + Math.sin(a) * w * 0.42 }, s: w * 1.45, sy: w * 0.95, r: [0, a, -0.3], c: col.clone().multiplyScalar(0.6 + 0.55 * r() + 0.25 * y / h) }); } }
}

/** An iron-ribbed glass dome on a drum. Openings are angles (radians, from +z toward +x) left free of glazing at ground level. */
export function glasshouse(kit: Kit, R: number, drum: number, openings: number[], o: { iron: string; ribs?: number; squash?: number; skip?: (i: number, j: number) => boolean; collar?: number }) {
  const n = o.ribs ?? 28, sq = o.squash ?? 0.86, rows = 7, top = Math.PI / 2 - 0.2, at = (i: number, j: number) => { const a = (i / n) * TAU, e = (j / rows) * top; return V(Math.sin(a) * Math.cos(e) * R, drum + Math.sin(e) * R * sq, Math.cos(a) * Math.cos(e) * R); };
  const open = (i: number) => { const a = (((i + 0.5) / n) * TAU) % TAU; return openings.some(q => { let d = Math.abs(a - ((q % TAU) + TAU) % TAU); d = Math.min(d, TAU - d); return d < 1.75 / R; }); };
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, big = i % 4 === 0, s = V(Math.sin(a) * R, 0, Math.cos(a) * R), isOpen = open(i) && open((i - 1 + n) % n);
    if (!isOpen) kit.bar('iron', s, at(i, 0), big ? 0.1 : 0.05, { c: o.iron }, 8);
    kit.tube('iron', Array.from({ length: rows + 1 }, (_, j) => at(i, j).toArray() as [number, number, number]), big ? 0.085 : 0.04, { c: o.iron }, 14, 5);
    if (big && !isOpen) { kit.ball('brass', 0.16, { p: [s.x, drum + 0.1, s.z], c: '#c9a56a' }, 8); }
    if (!open(i)) { const b = V(Math.sin(a + TAU / n) * R, 0, Math.cos(a + TAU / n) * R), m = s.clone().add(b).multiplyScalar(0.5), w = s.distanceTo(b); kit.box('stone', w + 0.05, 0.75, 0.34, { p: [m.x, 0.37, m.z], r: [0, a + Math.PI / n, 0], c: '#cbb9a0' }); kit.box('iron', w, 0.06, 0.1, { p: [m.x, drum * 0.62, m.z], r: [0, a + Math.PI / n, 0], c: o.iron }); kit.box('glass', w, drum - 0.75, 0.02, { p: [m.x, (drum + 0.75) / 2, m.z], r: [0, a + Math.PI / n, 0], c: '#dff0ea' });
      kit.ring('iron', w * 0.33, 0.022, { p: [m.x, drum - w * 0.42, m.z], r: [0, a + Math.PI / n, 0], c: o.iron }, 16); }
    for (let j = 0; j < rows; j++) if (!o.skip?.(i, j)) { const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], g = new THREE.BufferGeometry().setFromPoints([q[0], q[1], q[2], q[0], q[2], q[3]]); g.computeVertexNormals(); kit.add('glass', g, { c: hash(i, j, 4) > 0.86 ? '#ffd9a0' : '#e4f2ee' }); }
  }
  for (let j = 0; j <= rows; j++) { const e = (j / rows) * top; kit.ring('iron', Math.cos(e) * R, j === 0 ? 0.13 : 0.04, { p: [0, drum + Math.sin(e) * R * sq, 0], r: [Math.PI / 2, 0, 0], c: o.iron }, 64); }
  const cy = drum + Math.sin(top) * R * sq, cr = Math.cos(top) * R; kit.cyl('iron', cr * 0.96, cr, 1.1, { p: [0, cy + 0.5, 0], c: o.iron }, 20, true); kit.lathe('brass', [[cr * 1.08, 0], [cr * 0.9, 0.5], [cr * 0.45, 1], [0.16, 1.5], [0.1, 2.6], [0.03, 5]], { p: [0, cy + 1, 0], c: '#b98f55' }, 20);
}
/** A pointed or round arch frame standing in the xy plane, base at y = 0. */
export function arch(kit: Kit, mat: MatName, w: number, h: number, t: number, d: number, o: Put = {}, pointed = false) {
  const s = new THREE.Shape(), W = w / 2 + t, spring = pointed ? h - w * 0.8 : h - w / 2, H = new THREE.Path();
  s.moveTo(-W, 0); s.lineTo(-W, spring); if (pointed) { s.quadraticCurveTo(-W, h * 0.86 + t, 0, h + t * 1.3); s.quadraticCurveTo(W, h * 0.86 + t, W, spring); } else s.absarc(0, spring, W, Math.PI, 0, true); s.lineTo(W, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, spring);
  if (pointed) { s.quadraticCurveTo(w / 2, h * 0.84, 0, h); s.quadraticCurveTo(-w / 2, h * 0.84, -w / 2, spring); } else s.absarc(0, spring, w / 2, 0, Math.PI, false); s.lineTo(-w / 2, 0); void H;
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 14 }); g.translate(0, 0, -d / 2); kit.add(mat, g, o);
}
export function column(kit: Kit, x: number, z: number, h: number, r: number, c: string, mat: MatName = 'stone', y = 0) {
  kit.lathe(mat, [[r * 1.5, 0], [r * 1.5, r * 0.5], [r * 1.25, r * 0.7], [r * 1.32, r * 0.95], [r, r * 1.25], [r * 0.88, h - r * 1.9], [r * 1.1, h - r * 1.6], [r * 0.95, h - r * 1.4], [r * 1.5, h - r * 0.5], [r * 1.6, h - r * 0.4], [r * 1.6, h]], { p: [x, y, z], c }, 16);
}
const SPINES = ['#6b2f2a', '#2f4a4f', '#7a5a2c', '#3b3258', '#5b6a45', '#8a4a34', '#26364f', '#94805a', '#4b2233'];
/** A run of books along +x from (x, y, z). */
export function books(kit: Kit, x: number, y: number, z: number, len: number, ry: number, r: Rng, h = 0.3) {
  kit.at(x, y, z, ry, () => { let q = 0; while (q < len - 0.03) { const w = 0.025 + r() * 0.045, bh = h * (0.68 + r() * 0.32), d = 0.17 + r() * 0.05, lean = r() > 0.93 ? 0.16 : 0, c = SPINES[(r() * SPINES.length) | 0]; if (r() > 0.05) { kit.box('smoothed', w * 0.94, bh, d, { p: [q + w / 2, bh / 2, 0], r: [0, 0, lean], c }); if (r() > 0.45) kit.box('gold', w * 0.96, 0.008, 0.01, { p: [q + w / 2, bh * 0.78, d / 2], r: [0, 0, lean], c: '#d9b25e' }); } q += w; } });
}
/** An open bookcase centred on x, facing +z. */
export function bookcase(kit: Kit, w: number, h: number, shelves: number, c: string, r: Rng, fill = 1, d = 0.34) {
  kit.box('planks', w, h, 0.03, { p: [0, h / 2, -d / 2], c }); for (const s of [-1, 1]) { kit.box('planks', 0.07, h, d, { p: [s * (w / 2), h / 2, 0], c }); kit.cyl('planks', 0.03, 0.03, h - 0.3, { p: [s * (w / 2), h / 2, d / 2], c }, 8); }
  kit.soft('planks', w + 0.22, 0.12, d + 0.12, { p: [0, h + 0.04, 0], c }); kit.box('planks', w + 0.12, 0.05, d + 0.06, { p: [0, h - 0.06, 0], c }); kit.box('planks', w + 0.1, 0.16, d + 0.05, { p: [0, 0.08, 0], c });
  for (let i = 0; i < shelves; i++) { const y = 0.16 + (i / shelves) * (h - 0.22); kit.box('planks', w, 0.035, d, { p: [0, y, 0], c }); if (r() < fill) books(kit, -w / 2 + 0.06, y + 0.02, 0.02, w - 0.12, 0, r, ((h - 0.22) / shelves) * 0.86); }
}
/** Hanging lantern; returns nothing, light is placed by the caller. */
export function lantern(kit: Kit, x: number, y: number, z: number, s = 1, glow = '#ffb45e', lit = 3) {
  kit.at(x, y, z, 0, () => { for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.bar('brass', V(Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1), V(Math.cos(a) * 0.12, 0.3, Math.sin(a) * 0.12), 0.008, { c: '#8a6a3c' }, 5); } kit.cyl('brass', 0.12, 0.12, 0.03, { c: '#8a6a3c' }, 12); kit.lathe('brass', [[0.16, 0.3], [0.12, 0.35], [0.05, 0.42], [0.02, 0.5], [0, 0.5]], { c: '#8a6a3c' }, 12); kit.cyl('glass', 0.1, 0.09, 0.28, { p: [0, 0.16, 0], c: '#ffe0b0' }, 10, true); if (lit) kit.ball('glow', 0.045, { p: [0, 0.12, 0], s: [1, 1.5, 1], c: glow, glow: lit }, 8); }, s);
}
/** Vines trailing along a line of points. */
export function hang(fo: Foliage, kind: 'ivy' | 'willow', pts: THREE.Vector3Like[], len: number, c: string, r: Rng, w = 0.9) { const col = new THREE.Color(c); for (const p of pts) fo.add(kind, { p, s: w * (0.8 + r() * 0.5), sy: len * (0.5 + r() * 0.8), r: [0, r() * TAU, 0], c: col.clone().multiplyScalar(0.65 + r() * 0.6) }); }
export const v3 = V;
