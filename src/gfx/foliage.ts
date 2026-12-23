// Leaves, fronds, flowers and grasses: painted cards, thousands at a time, lit as soft masses and moved by wind.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, type Rng } from './noise';
import { Layer, patch } from './materials';

export type LeafKind = 'broad' | 'fine' | 'needle' | 'palm' | 'fern' | 'ivy' | 'willow' | 'grass' | 'blossom' | 'bigleaf' | 'lily';
const S = 256;
type G = CanvasRenderingContext2D;
function leaf(g: G, x: number, y: number, l: number, w: number, a: number, tone: number) {
  g.save(); g.translate(x, y); g.rotate(a); const v = Math.round(120 + tone * 120);
  const gr = g.createLinearGradient(0, -w, 0, w); gr.addColorStop(0, `rgb(${v},${v},${v})`); gr.addColorStop(1, `rgb(${v * 0.68 | 0},${v * 0.68 | 0},${v * 0.68 | 0})`);
  g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * 0.3, -w, l * 0.75, -w * 0.8, l, 0); g.bezierCurveTo(l * 0.75, w * 0.8, l * 0.3, w, 0, 0); g.fill();
  g.strokeStyle = `rgba(255,255,255,.35)`; g.lineWidth = Math.max(0.7, w * 0.08); g.beginPath(); g.moveTo(0, 0); g.lineTo(l * 0.92, 0); g.stroke(); g.restore();
}
const PAINT: Record<LeafKind, (g: G, r: Rng) => void> = {
  broad: (g, r) => { for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 88; leaf(g, 128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 30 + r() * 20, 9 + r() * 5, a + (r() - 0.5) * 1.6, 0.25 + r() * 0.75); } },
  fine: (g, r) => { g.strokeStyle = '#777'; for (let b = 0; b < 9; b++) { const a = (b / 9) * 6.28 + r(), n = 9; for (let i = 1; i < n; i++) { const d = i * 12, x = 128 + Math.cos(a + i * 0.04) * d, y = 128 + Math.sin(a + i * 0.04) * d; leaf(g, x, y, 17, 4.5, a + 0.9, 0.3 + r() * 0.7); leaf(g, x, y, 17, 4.5, a - 0.9, 0.3 + r() * 0.7); } } },
  needle: (g, r) => { for (let b = 0; b < 7; b++) { const y0 = 24 + b * 32; for (let i = 0; i < 44; i++) { const x = 8 + i * 5.5, dr = Math.abs(x - 128) * 0.22; const v = 90 + r() * 130 | 0; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 4.2; g.beginPath(); g.moveTo(x, y0 + dr); g.lineTo(x + (x < 128 ? -10 : 10) * r() + (r() - 0.5) * 8, y0 + dr + 14 + r() * 22); g.stroke(); } } },
  palm: (g, r) => { g.strokeStyle = '#999'; g.lineWidth = 4; g.beginPath(); g.moveTo(128, 256); g.lineTo(128, 10); g.stroke(); for (let i = 0; i < 34; i++) { const y = 246 - i * 7, l = 112 * Math.sin(Math.PI * Math.min(1, 0.22 + (i / 34) * 0.78)) + 14; for (const s of [-1, 1]) leaf(g, 128, y, l, 5, -Math.PI / 2 + s * (1.12 - i * 0.017), 0.35 + r() * 0.65); } },
  fern: (g, r) => { g.strokeStyle = '#888'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 256); g.lineTo(128, 6); g.stroke(); for (let i = 0; i < 24; i++) { const y = 250 - i * 10.4, l = 104 * (1 - i / 25) + 6; for (const s of [-1, 1]) for (let j = 1; j < l / 9; j++) leaf(g, 128 + s * j * 9, y - j * 2.4, 13 * (1 - j * 9 / (l + 30)) + 5, 4, -Math.PI / 2 + s * 0.6 + (j % 2 ? 0.7 : -0.7), 0.35 + r() * 0.65); } },
  ivy: (g, r) => { for (let s = 0; s < 5; s++) { let x = 30 + s * 49, y = 0; g.strokeStyle = '#666'; g.lineWidth = 2; const end = 150 + r() * 106; while (y < end) { const nx = x + (r() - 0.5) * 12, ny = y + 11; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; for (const d of [-1, 1]) if (r() > 0.18) leaf(g, x, y, 14 + r() * 8, 6.5, Math.PI / 2 + d * (0.7 + r() * 0.8), 0.2 + r() * 0.8); } } },
  willow: (g, r) => { for (let s = 0; s < 7; s++) { let x = 18 + s * 36.5; const end = 175 + r() * 80; g.strokeStyle = '#aaa'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, end); g.stroke(); for (let y = 2; y < end; y += 7) for (const d of [-1, 1]) leaf(g, x, y, 19 + r() * 9, 3, Math.PI / 2 + d * (0.3 + r() * 0.3), 0.4 + r() * 0.6); } },
  grass: (g, r) => { for (let i = 0; i < 38; i++) { const x = 20 + r() * 216, h = 90 + r() * 156, b = (r() - 0.5) * 80, v = 100 + r() * 150 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.moveTo(x - 3, 256); g.quadraticCurveTo(x, 256 - h * 0.6, x + b, 256 - h); g.quadraticCurveTo(x + 4, 256 - h * 0.5, x + 3, 256); g.fill(); } },
  blossom: (g, r) => { for (let i = 0; i < 21; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 88, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, q = 13 + r() * 11, t = r(); for (let p = 0; p < 5; p++) leaf(g, x, y, q * 1.25, q * 0.55, p * 1.257 + t, 0.7 + r() * 0.3); g.fillStyle = '#7a7a7a'; g.beginPath(); g.arc(x, y, q * 0.2, 0, 7); g.fill(); } },
  bigleaf: (g) => { leaf(g, 128, 252, 246, 78, -Math.PI / 2, 0.62); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2; for (let i = 1; i < 9; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128, 250 - i * 24); g.quadraticCurveTo(128 + s * 30, 238 - i * 25, 128 + s * 62 * Math.sin(i / 9 * 3.1), 212 - i * 23); g.stroke(); } },
  lily: (g) => { for (let p = 0; p < 6; p++) leaf(g, 128, 128, 116, 31, p * 1.047 + 0.3, 0.86); g.fillStyle = '#c9c9c9'; for (let p = 0; p < 6; p++) { g.beginPath(); g.arc(128 + Math.cos(p) * 24, 128 + Math.sin(p) * 24, 5, 0, 7); g.fill(); } },
};
const texs = new Map<LeafKind, THREE.Texture>();
function leafTexture(k: LeafKind) {
  let t = texs.get(k); if (t) return t; const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d')!; PAINT[k](g, rng(k.length * 97 + k.charCodeAt(0)));
  // Bleed colour into the transparent texels so mipmaps don't grow dark halos.
  const d = g.getImageData(0, 0, S, S); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 3] < 8) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 150; d.data[i + 3] = 0; } 
  t = new THREE.DataTexture(new Uint8Array(d.data.buffer), S, S); t.flipY = true; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4;
  // DataTexture ignores flipY for some uploads, so flip the rows here.
  const a = (t.image as { data: Uint8Array }).data, row = S * 4, tmp = new Uint8Array(row); for (let y = 0; y < S / 2; y++) { const u = y * row, v = (S - 1 - y) * row; tmp.set(a.subarray(u, u + row)); a.copyWithin(u, v, v + row); a.set(tmp, v); } t.flipY = false;
  t.needsUpdate = true; texs.set(k, t); return t;
}
/** Two crossed, slightly cupped cards. `hang` puts the pivot at the top. */
function card(planes: number, pivot: 'mid' | 'base' | 'top', bend: number) {
  const list: THREE.BufferGeometry[] = [];
  for (let i = 0; i < planes; i++) { const g = new THREE.PlaneGeometry(1, 1, 1, 4), p = g.attributes.position, uv = g.attributes.uv; for (let j = 0; j < p.count; j++) { const v = uv.getY(j); p.setZ(j, p.getZ(j) + bend * (v - 0.5) * (v - 0.5) * 2 * (pivot === 'base' ? v * 2 : 1)); if (pivot === 'base') p.setY(j, v); if (pivot === 'top') { p.setY(j, v - 1); uv.setY(j, v); } } g.rotateY((i / planes) * Math.PI); list.push(g); }
  const g = mergeGeometries(list)!, p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.set(p.getX(i), p.getY(i) + (pivot === 'top' ? 0.8 : 0.45), p.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g;
}
const SHAPE: Record<LeafKind, [number, 'mid' | 'base' | 'top', number, number]> = { broad: [2, 'mid', 0.3, 0.05], fine: [2, 'mid', 0.3, 0.05], needle: [2, 'mid', 0.2, 0.03], palm: [1, 'base', -1.3, 0.05], fern: [1, 'base', -1.2, 0.04], ivy: [1, 'top', 0.1, 0.03], willow: [2, 'top', 0.12, 0.05], grass: [2, 'base', 0.1, 0.09], blossom: [2, 'mid', 0.3, 0.04], bigleaf: [1, 'base', -0.9, 0.04], lily: [2, 'mid', 0.5, 0.03] };

export interface Sprig { p: THREE.Vector3Like; s: number; sy?: number; r?: [number, number, number]; c: string | THREE.Color }
export class Foliage {
  private sets = new Map<LeafKind, Sprig[]>();
  constructor(private layer?: Layer, private keep = 1) {}
  add(k: LeafKind, s: Sprig) { let l = this.sets.get(k); if (!l) this.sets.set(k, (l = [])); l.push(s); return this; }
  build(o: { shadow?: boolean } = {}) {
    const g = new THREE.Group(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    for (const [k, all] of this.sets) {
      const step = 1 / this.keep, list = this.keep >= 1 ? all : all.filter((_, i) => Math.floor(i / step) !== Math.floor((i - 1) / step)), grow = this.keep >= 1 ? 1 : 1 + (1 - this.keep) * 0.35;
      const [planes, pivot, bend, sway] = SHAPE[k], flip = k === 'willow' || k === 'ivy';
      const mat = patch(new THREE.MeshStandardMaterial({ map: leafTexture(k), alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.78, envMapIntensity: 0.7 }), { layer: this.layer, soft: true, sway: flip ? 0 : sway });
      if (flip) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = (s, r) => { prev.call(mat, s, r); s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec3 ip = instanceMatrix[3].xyz; float a = ${sway.toFixed(3)} * uWind * (1. - uv.y) * (1. - uv.y) * 2.4; float ph = ip.x * .35 + ip.z * .3; transformed.z += ${k === 'willow' ? '1.15' : '0.'} * (1. - exp(-5. * (1. - uv.y))); transformed.x += a * (sin(uTime * .8 + ph + uv.y * 2.) + .4 * sin(uTime * 2.1 + ph * 3.)); transformed.z += a * cos(uTime * .67 + ph * 1.2 + uv.y * 1.6); }`); }; const key = mat.customProgramCacheKey(); mat.customProgramCacheKey = () => key + 'hang' + sway; }
      const mesh = new THREE.InstancedMesh(card(planes, pivot, bend), mat, list.length);
      list.forEach((s, i) => { const w = s.s * grow, h = (s.sy ?? s.s) * (flip ? 1 : grow); q.setFromEuler(e.set(...(s.r ?? [0, 0, 0]), 'YXZ')); m.compose(new THREE.Vector3(s.p.x, s.p.y, s.p.z), q, new THREE.Vector3(w, h, w)); mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.set(s.c)); });
      mesh.castShadow = o.shadow !== false; mesh.receiveShadow = true; mesh.computeBoundingSphere(); g.add(mesh);
      if (mesh.castShadow) mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTexture(k), alphaTest: 0.3, side: THREE.DoubleSide });
    }
    this.sets.clear(); if (this.layer) { this.layer.objects.push(g); g.visible = false; } return g;
  }
}
