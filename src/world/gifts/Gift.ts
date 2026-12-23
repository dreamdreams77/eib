// Something made for one person, that they can do. The shapes live here in the open; every private word lives in the sealed pack.
import * as THREE from 'three';
import type { Game } from '../../Game';
import type { GiftWords } from '../../content/personal';
import type { PlaceId } from '../../content/ring';
import { Kit, type Put } from '../../gfx/Kit';
import type { MatName } from '../../gfx/materials';
import { Place, type Look } from '../Place';

export abstract class Gift extends Place {
  private waits: { ready: () => boolean; go: () => void }[] = [];
  constructor(g: Game, protected words: GiftWords, id: PlaceId | 'between', index: number) { super(g, id, index); }
  protected key(s: string) { return `gift.${this.words.gift}.${s}`; }
  protected has(k: string) { return !!this.words.say[k]?.length; }
  protected say(k: string, now = true) { const l = this.words.say[k]; if (l?.length) this.g.hud.say(l, now); }
  protected line(k: string, or: string) { return this.words.say[k]?.[0] ?? or; }
  /** What it says when looked at, before and after. */
  protected looks(): Look[] { return [{ text: this.line('look', '') }, { when: () => this.done && this.has('after'), text: this.line('after', '') }]; }
  get done() { return this.g.r.m.told.includes('gift:' + this.words.gift); }
  protected finish() { if (!this.g.r.tell('gift:' + this.words.gift)) return false; this.g.save(); return true; }
  protected dial(k = '') { return this.g.r.m.dials[this.key(k)] ?? 0; }
  protected setDial(v: number, k = '') { this.g.r.m.dials[this.key(k)] = v; }
  /** Wait inside world time, so nothing runs on while the world is paused. */
  protected until(ready: () => boolean) { return new Promise<void>(go => this.waits.push({ ready, go })); }
  protected pause(s: number) { const t = this.g.time + s; return this.until(() => this.g.time >= t); }
  protected quiet() { return this.until(() => !this.g.hud.talking); }
  update(dt: number, t: number, near: number) { if (this.waits.length) { const now = this.waits.filter(w => w.ready()); this.waits = this.waits.filter(w => !now.includes(w)); for (const w of now) w.go(); } if (near < 45) this.live(dt, t, near); }
  protected live(_dt: number, _t: number, _near: number) {}
  /** A separate group for something that moves. */
  protected part(make: (k: Kit) => void, into: THREE.Object3D = this.inner, shadow = true) { const k = new Kit(), g = new THREE.Group(); make(k); g.add(k.build({ shadow })); into.add(g); return g; }
}

/** Hand-lettered words on something: a sign, a sleeve, a number over a die. */
export function lettering(text: string, o: { w: number; h: number; size: number; ink: string; paper?: string; glow?: boolean }) {
  const c = document.createElement('canvas'); c.width = Math.round(o.w * 400); c.height = Math.round(o.h * 400); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h), o.glow ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, transparent: !o.paper, roughness: 0.9 }));
  const write = (t: string, paper = o.paper) => { const g = c.getContext('2d')!; g.clearRect(0, 0, c.width, c.height); if (paper) { g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height); } g.fillStyle = o.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; let px = o.size * 400; const wrap = () => { g.font = `400 ${px}px Spectral, Georgia, serif`; const out: string[] = []; for (const part of t.split('\n')) { let l = ''; for (const w of part.split(' ')) { const n = l ? l + ' ' + w : w; if (l && g.measureText(n).width > c.width * 0.86) { out.push(l); l = w; } else l = n; } out.push(l); } return out; }; let lines = wrap(); while (px > 12 && (lines.length * px * 1.15 > c.height * 0.9 || lines.some(l => g.measureText(l).width > c.width * 0.9))) { px *= 0.92; lines = wrap(); } lines.forEach((l, i) => g.fillText(l, c.width / 2, c.height / 2 + (i - (lines.length - 1) / 2) * px * 1.15)); tex.needsUpdate = true; };
  write(text); void document.fonts?.ready.then(() => write(last)); let last = text; return { m, write: (t: string, paper?: string) => { last = t; write(t, paper ?? o.paper); } };
}

/** Lights that burst, drift and fall: a small firework, or a wish let go. */
export class Sparks {
  readonly points: THREE.Points; private v: Float32Array; private life: Float32Array; private base: Float32Array; private next = 0;
  constructor(private n = 700, size = 0.09) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); this.v = new Float32Array(n * 4); this.life = new Float32Array(n); this.base = new Float32Array(n * 3);
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!, gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ size, map: new THREE.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); this.points.frustumCulled = false; this.points.visible = false;
  }
  burst(at: THREE.Vector3Like, color: string, count = 70, speed = 3, fall = 1.4, life = 2.2) {
    const col = new THREE.Color(color).multiplyScalar(2.4), p = this.points.geometry.attributes.position as THREE.BufferAttribute; this.points.visible = true;
    for (let i = 0; i < count; i++) { const k = this.next++ % this.n, a = Math.random() * 6.283, z = Math.random() * 2 - 1, r = Math.sqrt(1 - z * z), s = speed * (0.75 + Math.random() * 0.3); p.setXYZ(k, at.x, at.y, at.z); this.v.set([Math.cos(a) * r * s, z * s, Math.sin(a) * r * s, fall], k * 4); this.life[k] = life * (0.6 + Math.random() * 0.5); this.base.set([col.r, col.g, col.b], k * 3); }
  }
  /** Many small lights sinking slowly from above. */
  snow(at: THREE.Vector3Like, colors: string[], count = 160, spread = 9, life = 9) {
    const p = this.points.geometry.attributes.position as THREE.BufferAttribute; this.points.visible = true;
    for (let i = 0; i < count; i++) { const k = this.next++ % this.n, a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * spread, col = new THREE.Color(colors[i % colors.length]).multiplyScalar(2.2); p.setXYZ(k, at.x + Math.cos(a) * d, at.y + 3 + Math.random() * 5, at.z + Math.sin(a) * d); this.v.set([(Math.random() - 0.5) * 0.4, -0.5 - Math.random() * 0.35, (Math.random() - 0.5) * 0.4, 0], k * 4); this.life[k] = life * (0.5 + Math.random() * 0.5); this.base.set([col.r, col.g, col.b], k * 3); }
  }
  update(dt: number) {
    if (!this.points.visible) return; let any = false; const p = this.points.geometry.attributes.position as THREE.BufferAttribute, c = this.points.geometry.attributes.color as THREE.BufferAttribute, drag = Math.exp(-dt * 1.1);
    for (let i = 0; i < this.n; i++) { if (this.life[i] <= 0) continue; any = true; this.life[i] -= dt; const f = this.v[i * 4 + 3], q = f ? drag : 1; for (let j = 0; j < 3; j++) this.v[i * 4 + j] *= q; this.v[i * 4 + 1] -= f * dt; p.setXYZ(i, p.getX(i) + this.v[i * 4] * dt, p.getY(i) + this.v[i * 4 + 1] * dt, p.getZ(i) + this.v[i * 4 + 2] * dt); const l = Math.max(0, Math.min(1, this.life[i])); c.setXYZ(i, this.base[i * 3] * l, this.base[i * 3 + 1] * l, this.base[i * 3 + 2] * l); }
    p.needsUpdate = c.needsUpdate = true; this.points.visible = any;
  }
}
export type { Kit, Put, MatName };
