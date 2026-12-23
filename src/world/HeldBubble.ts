// What you carry, held up at arm's length: a bubble with a small world inside.
import * as THREE from 'three';
import { damp } from '../gfx/noise';
import { shared } from '../gfx/materials';
import { Kit } from '../gfx/Kit';
import { halo } from './Motes';
import type { BubbleId } from '../content/threads';

export function bubbleMaterial() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime }, vertexShader: 'varying vec3 vN, vV, vP; uniform float uTime; void main(){ vec3 p = position; p += normal * .012 * sin(uTime * 2. + position.y * 9. + position.x * 7.); vP = position; vec4 v = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }',
    fragmentShader: 'varying vec3 vN, vV, vP; uniform float uTime; void main(){ float f = 1. - abs(dot(normalize(vN), normalize(vV))); float w = f * 5. + sin(vP.y * 6. + uTime * .5) * .5 + sin(vP.x * 5. - uTime * .3) * .5; vec3 c = .5 + .5 * cos(w + vec3(0., 2.1, 4.2)); float r = pow(f, 2.6); float hi = smoothstep(.955, .985, dot(normalize(vN), normalize(vec3(-.45, .6, .65)))) + .5 * smoothstep(.975, .99, dot(normalize(vN), normalize(vec3(.5, -.55, .65)))); gl_FragColor = vec4(mix(vec3(.75, .9, 1.), c, .55) * (r * 1.3 + .04) + hi * 1.4, r * .85 + hi + .05); }' });
}
export function miniature(b: BubbleId) {
  const k = new Kit(), g = new THREE.Group();
  if (b === 'house') { k.box('plaster', 0.5, 0.42, 0.4, { p: [0, 0.02, 0], c: '#c9b089' }); k.cyl('planks', 0.03, 0.42, 0.3, { p: [0, 0.38, 0], r: [0, Math.PI / 4, 0], c: '#47586b' }, 4); k.box('stone', 0.07, 0.25, 0.07, { p: [0.14, 0.45, 0.05], c: '#8a5b48' }); for (const [x, y] of [[-0.13, 0.1], [0.13, 0.1], [0.13, -0.08]]) k.box('smoothed', 0.08, 0.1, 0.02, { p: [x, y, 0.2], c: '#1c2238' }); k.box('glow', 0.085, 0.105, 0.025, { p: [-0.13, -0.08, 0.2], c: '#ffb45e', glow: 4 }); }
  if (b === 'tune') { k.soft('planks', 0.44, 0.2, 0.3, { p: [0, -0.1, 0], c: '#7b4a2c' }, 0.02); k.soft('planks', 0.44, 0.05, 0.3, { p: [0, 0.16, -0.18], r: [-1.1, 0, 0], c: '#7b4a2c' }, 0.02); k.cyl('brass', 0.06, 0.06, 0.32, { p: [0, 0.02, 0], r: [0, 0, Math.PI / 2], c: '#e8c078' }, 14); for (let i = 0; i < 9; i++) if (i !== 5) k.box('brass', 0.022, 0.012, 0.12, { p: [-0.13 + i * 0.033, 0.03, 0.09], c: '#ffe2a8' }); k.cyl('brass', 0.012, 0.012, 0.12, { p: [0.28, 0.02, 0], r: [0, 0, Math.PI / 2], c: '#e8c078' }, 6); }
  if (b === 'lights') { for (const [x, y] of [[0, 0.22], [-0.2, -0.13], [0.2, -0.13]]) { k.ball('glow', 0.035, { p: [x, y, 0], c: '#b8ffe9', glow: 4 }, 8); const h = halo('#7fe3d4', 0.36, 0.7); h.position.set(x, y, 0); g.add(h); } }
  if (b === 'key') { const p = KEY_POINTS.map(([x, y, z]) => new THREE.Vector3(x * 0.3, y * 0.3, z * 0.3)); for (const q of p) k.ball('glow', 0.018, { p: q.toArray() as never, c: '#dfe9ff', glow: 4 }, 6); for (const [a, c] of KEY_LINES) k.bar('glow', p[a], p[c], 0.004, { c: '#8fb8ff', glow: 1.2 }, 4); }
  if (b === 'seed') { k.lathe('bark', [[0, -0.2], [0.1, -0.12], [0.14, 0], [0.09, 0.14], [0, 0.24]], { c: '#c98d57' }, 14); k.box('smoothed', 0.5, 0.012, 0.42, { p: [0, -0.2, 0], r: [0.1, 0.3, 0.05], c: '#efe2c4' }); }
  if (b === 'picture') { g.add(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.4), new THREE.MeshBasicMaterial({ map: walkerPainting() }))); for (const [x, y, w, h] of [[0, 0.22, 0.58, 0.05], [0, -0.22, 0.58, 0.05], [-0.27, 0, 0.05, 0.48], [0.27, 0, 0.05, 0.48]]) k.soft('gold', w, h, 0.05, { p: [x, y, 0], c: '#d9aa5a' }); }
  g.add(k.build({ shadow: false })); return g;
}
export const KEY_POINTS: [number, number, number][] = [[-0.95, 0.35, 0], [-0.6, 0.8, 0], [-0.1, 0.65, 0], [-0.1, 0.1, 0], [-0.6, -0.05, 0], [0.55, -0.45, 0], [0.95, -0.8, 0]];
export const KEY_LINES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [3, 5], [5, 6]];
let wp: THREE.CanvasTexture | null = null;
/** The painting the flowers give you: a path, trees, someone walking away. Painted here, stroke by stroke. */
export function walkerPainting() {
  if (wp) return wp; const c = document.createElement('canvas'); c.width = 640; c.height = 512; const g = c.getContext('2d')!; let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.fillStyle = '#e8b48a'; g.fillRect(0, 0, 640, 512); g.lineCap = 'round';
  const dab = (x: number, y: number, l: number, w: number, a: number, col: string) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 6, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 6, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }, pick = (a: string[]) => a[(r() * a.length) | 0];
  for (let i = 0; i < 1500; i++) { const x = r() * 640, y = r() * 270, k = y / 270; dab(x, y, 34, 7, Math.atan2(y - 210, x - 350) + 1.57, pick(k < 0.4 ? ['#5f7fb8', '#7c92c4', '#8e8fc2', '#c59bb4'] : ['#f0c08c', '#f6d6a0', '#e9a57f', '#d998a0'])); }
  for (let i = 0; i < 1300; i++) { const x = r() * 640, y = 250 + r() * 262; dab(x, y, 22, 6, -1.2 + r() * 0.8, pick(['#3f6b54', '#5b8a5a', '#86a35a', '#2f5350', '#b98a9c', '#a7b86a'])); }
  for (let i = 0; i < 700; i++) { const k = r(), y = 256 + k * 256, w = 12 + k * 150, x = 350 - Math.sin(k * 2.4) * 60 + (r() - 0.5) * w; dab(x, y, 18 + k * 18, 5 + k * 5, 0.05, pick(['#f1d3a3', '#e6bd8d', '#d9a88a', '#fbe6bd', '#b792a4'])); }
  for (let t = 0; t < 13; t++) { const side = t % 2 ? 1 : -1, k = (t + 1) / 13, x = 350 + side * (50 + k * 260 + r() * 20), y = 265 + k * 130, h = 90 + k * 190; for (let i = 0; i < 12; i++) dab(x + (r() - 0.5) * 7 * k, y - i * h / 14, h / 12, 3 + k * 8, -1.57, pick(['#4a3540', '#5d4038', '#33304a'])); for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * (22 + k * 70); dab(x + Math.cos(a) * d, y - h + Math.sin(a) * d * 0.75, 12 + k * 9, 4 + k * 4, r() * 6, pick(['#ff9fc4', '#e67fa8', '#ffc9d8', '#7fa866', '#4e8060', '#f7b38c'])); } }
  for (let i = 0; i < 26; i++) dab(322 + (r() - 0.5) * 13, 318 + r() * 34, 14, 5, 1.5, pick(['#26365e', '#31467a', '#1d2747'])); dab(319, 348, 24, 5, 1.62, '#221c2e'); dab(327, 348, 24, 5, 1.45, '#221c2e'); g.fillStyle = '#5a3524'; g.beginPath(); g.arc(323, 309, 8, 0, 7); g.fill(); for (let i = 0; i < 14; i++) dab(330 + r() * 40, 372 + r() * 14, 20, 4, 0.2, 'rgba(70,50,80,.5)');
  wp = new THREE.CanvasTexture(c); wp.colorSpace = THREE.SRGBColorSpace; return wp;
}
export class HeldBubble {
  readonly obj = new THREE.Group(); private made = new Map<BubbleId, THREE.Group>(); private shown: BubbleId | null = null; private k = 0;
  constructor(cam: THREE.Camera) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.46, 40, 28), bubbleMaterial()); s.renderOrder = 20; this.obj.add(s); this.obj.visible = false; cam.add(this.obj); }
  update(dt: number, t: number, b: BubbleId | null) {
    this.k = damp(this.k, b && b === this.shown ? 1 : 0, 9, dt); if (b !== this.shown && this.k < 0.05) { if (this.shown) this.made.get(this.shown)!.visible = false; this.shown = b; if (b) { let m = this.made.get(b); if (!m) { m = miniature(b); m.scale.setScalar(0.62); this.made.set(b, m); this.obj.add(m); } m.visible = true; } }
    this.obj.visible = this.k > 0.02; if (this.shown) this.made.get(this.shown)!.rotation.y = this.shown === 'picture' || this.shown === 'key' ? Math.sin(t * 0.7) * 0.35 : t * 0.5; const s = this.k * 0.3; this.obj.scale.setScalar(s); const narrow = innerWidth < innerHeight; this.obj.position.set(narrow ? 0.12 : 0.36, -0.3 - (1 - this.k) * 0.3 + Math.sin(t * 1.4) * 0.008, narrow ? -0.95 : -0.85);
  }
}
