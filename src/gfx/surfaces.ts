// Every surface in the world, painted in code: colour, relief and roughness that tile. Nothing is downloaded.
import * as THREE from 'three';
import { clamp, hash, mix, smooth, tfbm } from './noise';

export interface Texel { r: number; g: number; b: number; h: number; k: number } // colour 0..1, height, roughness
export interface Surface { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture; metres: number }

const tex = (c: HTMLCanvasElement, srgb: boolean, aniso = 4) => {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
};
function paint(size: number, metres: number, relief: number, f: (u: number, v: number, o: Texel) => void): Surface {
  const n = size * size, H = new Float32Array(n), o: Texel = { r: 0, g: 0, b: 0, h: 0, k: 0.8 };
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!; return { c, g, d: g.createImageData(size, size) }; };
  const C = mk(), N = mk(), R = mk();
  for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i++) {
    f(x / size, y / size, o); H[i] = o.h; const j = i * 4;
    C.d.data[j] = clamp(o.r) * 255; C.d.data[j + 1] = clamp(o.g) * 255; C.d.data[j + 2] = clamp(o.b) * 255; C.d.data[j + 3] = 255;
    R.d.data[j] = R.d.data[j + 1] = R.d.data[j + 2] = clamp(o.k) * 255; R.d.data[j + 3] = 255;
  }
  const s = relief * size / 64;
  for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i++) {
    const l = H[y * size + ((x - 1 + size) % size)], r = H[y * size + ((x + 1) % size)], u = H[((y - 1 + size) % size) * size + x], d = H[((y + 1) % size) * size + x];
    const nx = (l - r) * s, ny = (d - u) * s, q = 1 / Math.hypot(nx, ny, 1), j = i * 4;
    N.d.data[j] = (nx * q * 0.5 + 0.5) * 255; N.d.data[j + 1] = (ny * q * 0.5 + 0.5) * 255; N.d.data[j + 2] = (q * 0.5 + 0.5) * 255; N.d.data[j + 3] = 255;
  }
  for (const k of [C, N, R]) k.g.putImageData(k.d, 0, 0);
  return { map: tex(C.c, true), normalMap: tex(N.c, false), roughnessMap: tex(R.c, false), metres };
}
const set = (o: Texel, l: number, r = 1, g = 1, b = 1) => { o.r = l * r; o.g = l * g; o.b = l * b; };

/** Distance to the nearest and second nearest scattered point, tiling. */
function cells(u: number, v: number, n: number, s: number): [number, number, number] {
  const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = ((xi + i) % n + n) % n, cy = ((yi + j) % n + n) % n, px = xi + i + 0.15 + 0.7 * hash(cx, cy, s), py = yi + j + 0.15 + 0.7 * hash(cx, cy, s + 7), d = Math.hypot(px - x, py - y);
    if (d < a) { b = a; a = d; id = cx * 31 + cy; } else if (d < b) b = d;
  }
  return [a, b, id];
}

const MAKERS = {
  // Colours stay near neutral so vertex tints decide the hue.
  planks: (n: number) => paint(n, 2, 2.4, (u, v, o) => {
    const row = Math.floor(v * 8), f = v * 8 - row, off = hash(row, 3) , x = (u + off) % 1, half = x < 0.5 ? 0 : 1, id = hash(row, half, 9);
    const grain = tfbm(u, v, 3, row * 5 + half, 5, 64), fine = tfbm(u, v, 8, 77, 3, 128), gap = Math.min(smooth(0, 0.045, f), smooth(1, 0.955, f), smooth(0, 0.006, Math.abs(x - half * 0.5)));
    set(o, mix(0.12, 0.52 + id * 0.22 + (grain - 0.5) * 0.5 + (fine - 0.5) * 0.16, gap), 1, 0.86, 0.7); o.h = gap * 0.5 + grain * 0.18 + fine * 0.06; o.k = 0.62 - gap * 0.18 + grain * 0.2;
  }),
  stone: (n: number) => paint(n, 2.4, 2.2, (u, v, o) => {
    const row = Math.floor(v * 5), f = v * 5 - row, x = (u * 3 + (row % 2) * 0.5) % 3, c = Math.floor(x), g = x - c, wob = (tfbm(u, v, 8, 4) - 0.5) * 0.06;
    const e = Math.min(smooth(0.01, 0.06, f + wob), smooth(0.99, 0.94, f + wob), smooth(0.005, 0.035, g + wob), smooth(0.995, 0.965, g + wob)), pit = tfbm(u, v, 18, 9, 4), id = hash(row, c, 2), big = tfbm(u, v, 3, 12, 3);
    set(o, mix(0.4, 0.58 + id * 0.14 + (pit - 0.5) * 0.3 + (big - 0.5) * 0.25, e), 1, 0.97, 0.91); o.h = e * 0.6 + pit * 0.22; o.k = 0.92 - pit * 0.15;
  }),
  paving: (n: number) => paint(n, 3.2, 2, (u, v, o) => {
    const w = (tfbm(u, v, 6, 3) - 0.5) * 0.05, [a, b, id] = cells(u + w, v - w, 6, 5), e = smooth(0.02, 0.1, b - a), pit = tfbm(u, v, 20, 1, 4);
    set(o, mix(0.36, 0.55 + hash(id, 1) * 0.2 + (pit - 0.5) * 0.3, e), 1, 0.96, 0.88); o.h = e * 0.5 + pit * 0.16; o.k = mix(0.95, 0.68 + pit * 0.2, e);
  }),
  rock: (n: number) => paint(n, 6, 5, (u, v, o) => {
    const l = tfbm(u, v, 4, 2, 6), st = tfbm(u, v, 2, 8, 4, 14), [a, b] = cells(u, v, 7, 3), c = smooth(0, 0.12, b - a);
    const h = l * 0.6 + st * 0.5 + c * 0.12; set(o, 0.25 + h * 0.45, 1, 0.95, 0.88); o.h = h; o.k = 0.95;
  }),
  ground: (n: number) => paint(n, 4, 2.6, (u, v, o) => {
    const m = tfbm(u, v, 5, 21, 5), f = tfbm(u, v, 40, 5, 3), l = 0.32 + m * 0.3 + (f - 0.5) * 0.42; set(o, l, 0.95, 1, 0.72); o.h = f * 0.7 + m * 0.4; o.k = 0.97;
  }),
  bark: (n: number) => paint(n, 1.6, 4, (u, v, o) => {
    const w = tfbm(u, v, 4, 6, 3) * 0.22, r = tfbm(u + w, v, 14, 3, 4, 3), k = smooth(0.32, 0.62, r), f = tfbm(u, v, 30, 8, 3, 12);
    set(o, 0.2 + k * 0.38 + (f - 0.5) * 0.18, 1, 0.9, 0.78); o.h = k * 0.8 + f * 0.2; o.k = 0.95;
  }),
  metal: (n: number) => paint(n, 1.4, 0.7, (u, v, o) => {
    const p = tfbm(u, v, 5, 14, 5), s = tfbm(u, v, 3, 2, 3, 90), w = smooth(0.5, 0.72, p); set(o, 0.82 - w * 0.34 + (s - 0.5) * 0.14); o.h = s * 0.25 - w * 0.3; o.k = 0.28 + w * 0.45 + (s - 0.5) * 0.14;
  }),
  plaster: (n: number) => paint(n, 2.5, 0.9, (u, v, o) => {
    const p = tfbm(u, v, 6, 33, 5), f = tfbm(u, v, 50, 2, 2); set(o, 0.74 + (p - 0.5) * 0.26 + (f - 0.5) * 0.07); o.h = p * 0.6 + f * 0.16; o.k = 0.93;
  }),
  damask: (n: number) => paint(n, 1.1, 0.5, (u, v, o) => {
    // A repeating flower drawn from two mirrored curves.
    const q = (cu: number, cv: number) => { const x = Math.abs(((u - cu + 1.5) % 1) - 0.5), y = ((v - cv + 1.5) % 1) - 0.5, r = Math.hypot(x, y * 0.72), a = Math.atan2(y, x); return Math.max(smooth(0.03, 0, Math.abs(r - 0.17 - 0.07 * Math.cos(a * 4) - 0.035 * Math.cos(a * 9))), smooth(0.075, 0.05, r + 0.02 * Math.cos(a * 6))); };
    const d = Math.max(q(0.5, 0.25), q(0, 0.75)), f = tfbm(u, v, 40, 4, 2, 90); set(o, 0.42 + d * 0.26 + (f - 0.5) * 0.09); o.h = d * 0.35 + f * 0.1; o.k = 0.92 - d * 0.42;
  }),
  marble: (n: number) => paint(n, 2, 0.8, (u, v, o) => {
    const x = Math.floor(u * 2), y = Math.floor(v * 2), fx = u * 2 - x, fy = v * 2 - y, e = Math.min(smooth(0, 0.012, fx), smooth(1, 0.988, fx), smooth(0, 0.012, fy), smooth(1, 0.988, fy));
    const w = tfbm(u, v, 4, 6 + ((x + y) % 2) * 9, 5), vein = smooth(0.05, 0, Math.abs(w - 0.5)), dk = (x + y) % 2; set(o, mix(0.3, (dk ? 0.5 : 0.84) - vein * (dk ? -0.12 : 0.24) + (w - 0.5) * 0.14, e), 1, 0.98, 0.95); o.h = e * 0.25; o.k = 0.22 + (1 - e) * 0.5 + vein * 0.1;
  }),
  fabric: (n: number) => paint(n, 1.6, 0.8, (u, v, o) => {
    // A knotted carpet: border-free field of small medallions.
    const q = (s: number) => { const x = Math.abs(((u * s) % 1) - 0.5), y = Math.abs(((v * s) % 1) - 0.5); return x + y; };
    const a = q(4), b = q(8), t = (hash(Math.floor(u * n / 2), Math.floor(v * n / 2), 3) - 0.5) * 0.12, m = smooth(0.02, 0, Math.abs(a - 0.3)) + smooth(0.03, 0, Math.abs(b - 0.18)) * 0.7;
    set(o, 0.38 + t + m * 0.42, 1, 0.82 + m * 0.12, 0.72); o.h = m * 0.15 + t; o.k = 1;
  }),
  smoothed: (n: number) => paint(Math.min(n, 128), 2, 0.3, (u, v, o) => { const p = tfbm(u, v, 8, 3, 3); set(o, 0.9 + (p - 0.5) * 0.12); o.h = p * 0.3; o.k = 0.6 + (p - 0.5) * 0.2; }),
};
export type SurfaceName = keyof typeof MAKERS;
const cache = new Map<SurfaceName, Surface>(); let SIZE = 512;
export const setSurfaceSize = (n: number) => { SIZE = n; };
export function surface(name: SurfaceName): Surface { let s = cache.get(name); if (!s) cache.set(name, (s = MAKERS[name](SIZE))); return s; }
export const surfaceNames = Object.keys(MAKERS) as SurfaceName[];

/** Four independent tiling noises in one texture, for skies, water and clouds. */
let noiseTex: THREE.DataTexture | null = null;
export function noiseTexture() {
  if (noiseTex) return noiseTex; const n = 256, d = new Uint8Array(n * n * 4);
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) { const u = x / n, v = y / n; d[i] = tfbm(u, v, 4, 1, 6) * 255; d[i + 1] = tfbm(u, v, 8, 40, 5) * 255; d[i + 2] = tfbm(u, v, 16, 90, 4) * 255; d[i + 3] = tfbm(u, v, 5, 140, 5) * 255; }
  noiseTex = new THREE.DataTexture(d, n, n); noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping; noiseTex.magFilter = THREE.LinearFilter; noiseTex.minFilter = THREE.LinearMipmapLinearFilter; noiseTex.generateMipmaps = true; noiseTex.needsUpdate = true; return noiseTex;
}
