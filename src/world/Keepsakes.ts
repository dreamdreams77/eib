// Five ordinary things, modelled to be turned over in the hand. Each carries the same small leaf where you wouldn't look first.
import * as THREE from 'three';
import { Kit } from '../gfx/Kit';
import { v3 } from '../gfx/forms';
export type KeepsakeId = 'can' | 'spool' | 'fork' | 'cloth' | 'tag';
let leaf: THREE.CanvasTexture | null = null;
function leafMark() {
  if (leaf) return leaf; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; g.translate(64, 64); g.rotate(-0.5); g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 46); g.lineTo(0, -34); g.moveTo(0, 28); g.bezierCurveTo(-42, 12, -28, -28, 0, -46); g.bezierCurveTo(28, -28, 42, 12, 0, 28); g.stroke(); g.lineWidth = 3.5; for (const y of [12, -4, -20]) { g.beginPath(); g.moveTo(0, y); g.lineTo(-15, y - 11); g.moveTo(0, y); g.lineTo(15, y - 11); g.stroke(); }
  leaf = new THREE.CanvasTexture(c); return leaf;
}
/** Where the mark sits, and which way it faces, in the object's own space. */
const MARK: Record<KeepsakeId, { at: [number, number, number]; to: [number, number, number]; s: number }> = {
  can: { at: [-0.19, -0.01, 0], to: [-1, 0, 0.12], s: 0.1 }, spool: { at: [0, -0.187, 0], to: [0.05, -1, 0], s: 0.12 }, fork: { at: [0, -0.17, -0.021], to: [0, 0, -1], s: 0.055 }, cloth: { at: [0, 0, -0.034], to: [0, 0, -1], s: 0.11 }, tag: { at: [0, -0.02, -0.0075], to: [0, 0, -1], s: 0.12 },
};
export function keepsake(id: KeepsakeId) {
  const k = new Kit(), g = new THREE.Group();
  if (id === 'can') { k.lathe('metal', [[0, -0.15], [0.17, -0.15], [0.175, -0.13], [0.15, 0.1], [0.155, 0.12], [0.13, 0.13]], { c: '#5d9a8c' }, 24); k.tube('metal', [[0.13, -0.08, 0], [0.26, 0.0, 0], [0.34, 0.14, 0]], 0.022, { c: '#5d9a8c' }, 14, 8); k.cyl('brass', 0.05, 0.024, 0.05, { p: [0.355, 0.16, 0], r: [0, 0, -0.75], c: '#cfa865' }, 14); k.tube('metal', [[-0.12, 0.11, 0], [-0.13, 0.25, 0], [0, 0.28, 0], [0.12, 0.2, 0], [0.13, 0.11, 0]], 0.014, { c: '#5d9a8c' }, 22, 7); k.tube('brass', [[-0.05, 0.28, 0], [0, 0.282, 0], [0.05, 0.26, 0]], 0.0155, { c: '#d3b27a' }, 8, 7); for (const y of [-0.1, 0.06]) k.ring('metal', 0.172 - (y + 0.1) * 0.07, 0.006, { p: [0, y, 0], r: [Math.PI / 2, 0, 0], c: '#76b3a4' }, 32); }
  if (id === 'spool') { for (const s of [-1, 1]) k.lathe('planks', [[0, 0], [0.13, 0], [0.14, 0.012], [0.13, 0.03], [0.07, 0.045], [0, 0.045]], { p: [0, s * 0.185, 0], r: [s > 0 ? Math.PI : 0, 0, 0], c: '#d8a970' }, 28); k.cyl('fabric', 0.085, 0.085, 0.28, { c: '#28508f' }, 22); for (let i = 0; i < 22; i++) k.ring('fabric', 0.088 + (i % 2) * 0.003, 0.0075, { p: [0, -0.13 + i * 0.0124, 0], r: [Math.PI / 2 + 0.05, 0, 0], c: i % 3 ? '#3a6ab5' : '#4b80cf' }, 26); k.tube('fabric', [[0.09, 0.1, 0], [0.14, 0.02, 0.05], [0.11, -0.12, 0.1], [0.2, -0.2, 0.06]], 0.005, { c: '#4b80cf' }, 20, 5); }
  if (id === 'fork') { k.tube('brass', [[-0.045, 0.27, 0], [-0.045, 0.05, 0], [0, 0, 0], [0.045, 0.05, 0], [0.045, 0.27, 0]], 0.015, { c: '#dcc08a' }, 30, 8); k.soft('brass', 0.055, 0.24, 0.04, { p: [0, -0.13, 0], c: '#dcc08a' }, 0.01); k.ball('brass', 0.026, { p: [0, -0.265, 0], c: '#e8cf9c' }, 12); }
  if (id === 'cloth') { k.ring('brass', 0.15, 0.022, { c: '#d9ab5c' }, 44); k.cyl('crystal', 0.14, 0.14, 0.022, { r: [Math.PI / 2, 0, 0], c: '#dfeaff' }, 36); k.cyl('brass', 0.075, 0.075, 0.012, { p: [0, 0, -0.024], r: [Math.PI / 2, 0, 0], c: '#c99b50' }, 28); k.cyl('brass', 0.016, 0.02, 0.17, { p: [0, -0.25, 0], c: '#d9ab5c' }, 12); k.ball('brass', 0.028, { p: [0, -0.34, 0], c: '#e8c078' }, 12); }
  if (id === 'tag') { k.soft('smoothed', 0.22, 0.3, 0.01, { p: [0, -0.03, 0], c: '#ecd9ae' }, 0.02); k.ring('brass', 0.018, 0.005, { p: [0, 0.085, 0.004], c: '#cfa865' }, 18); for (let i = 0; i < 4; i++) k.box('dark', 0.13 - (i % 2) * 0.03, 0.005, 0.001, { p: [-0.01, 0.03 - i * 0.04, 0.0058], c: '#6b5644' }); k.tube('fabric', [[0, 0.085, 0.02], [0.05, 0.17, 0.02], [0, 0.24, 0], [-0.05, 0.17, -0.02], [0, 0.085, -0.02]], 0.006, { c: '#b38f5b' }, 26, 5); }
  g.add(k.build({ shadow: false })); const m = MARK[id], n = v3(...m.to).normalize(), mat = new THREE.MeshBasicMaterial({ map: leafMark(), alphaMap: null, color: '#3a2a1a', transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), mark = new THREE.Mesh(new THREE.PlaneGeometry(m.s, m.s), mat); mark.position.set(...m.at).addScaledVector(n, 0.004); mark.quaternion.setFromUnitVectors(v3(0, 0, 1), n); g.add(mark);
  return { g, normal: n, mark: mat };
}
