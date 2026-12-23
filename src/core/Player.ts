// You: a pair of eyes that walks with a little weight.
import * as THREE from 'three';
import { damp } from '../gfx/noise';
import type { Input } from './Input';
import type { Walk } from '../world/Walk';

export class Player {
  readonly pos = new THREE.Vector3(); yaw = 0; pitch = 0; speed = 0; private vx = 0; private vz = 0; private phase = 0; private yawV = 0; private pitchV = 0;
  goal: { x: number; z: number; t: number; last: number } | null = null; calm = false; frozen = false; onStep?: () => void; eye = 1.62;
  /** Replaces ordinary walking (the mirrored rooms wrap around). */
  override: ((x: number, z: number, dx: number, dz: number) => { x: number; z: number; y: number }) | null = null;
  constructor(private cam: THREE.PerspectiveCamera, private walk: Walk) {}
  place(x: number, z: number, yaw: number) { this.pos.set(x, this.walk.height(x, z) ?? 0, z); this.yaw = yaw; this.pitch = 0; this.vx = this.vz = this.yawV = this.pitchV = 0; this.goal = null; }
  get forward() { return new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); }
  lookToward(p: THREE.Vector3, k: number, dt: number) { const dx = p.x - this.pos.x, dy = p.y - this.pos.y - this.eye, dz = p.z - this.pos.z; let d = Math.atan2(-dx, -dz) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-k * dt)); this.pitch = damp(this.pitch, Math.atan2(dy, Math.hypot(dx, dz)), k, dt); }
  update(dt: number, inp: Input) {
    if (!this.frozen) { this.yawV = damp(this.yawV, 0, 22, dt) - inp.lookX * 0.55; this.pitchV = damp(this.pitchV, 0, 22, dt) - inp.lookY * 0.55; this.yaw += this.yawV * Math.min(1, dt * 40); this.pitch = Math.max(-1.35, Math.min(1.4, this.pitch + this.pitchV * Math.min(1, dt * 40))); }
    let mx = this.frozen ? 0 : inp.moveX, my = this.frozen ? 0 : inp.moveY; const s = Math.sin(this.yaw), c = Math.cos(this.yaw); let wx = mx * c - my * s, wz = -mx * s - my * c;
    if (mx || my || this.frozen) this.goal = null;
    if (this.goal) { const g = this.goal, dx = g.x - this.pos.x, dz = g.z - this.pos.z, d = Math.hypot(dx, dz); g.t += dt; if (d < 0.35 || g.t > 14) this.goal = null; else { const k = Math.min(1, d / 0.9) / d; wx = dx * k; wz = dz * k; if (g.t > 0.7 && this.speed < 0.25) this.goal = null; } }
    const sp = inp.running ? 6.4 : 3.9; this.vx = damp(this.vx, wx * sp, 9, dt); this.vz = damp(this.vz, wz * sp, 9, dt); const ox = this.pos.x, oz = this.pos.z;
    if (Math.hypot(this.vx, this.vz) > 0.02) { if (this.override) { const p = this.override(ox, oz, this.vx * dt, this.vz * dt); this.speed = Math.hypot(this.vx, this.vz); this.pos.set(p.x, p.y, p.z); } else { const p = this.walk.move(ox, oz, this.vx * dt, this.vz * dt); this.pos.x = p.x; this.pos.z = p.z; this.speed = damp(this.speed, Math.hypot(p.x - ox, p.z - oz) / Math.max(dt, 0.001), 12, dt); } } else this.speed = damp(this.speed, 0, 12, dt);
    if (!this.override) { const h = this.walk.height(this.pos.x, this.pos.z); if (h !== null) this.pos.y = damp(this.pos.y, h, 14, dt); }
    const was = Math.floor(this.phase / Math.PI); this.phase += this.speed * dt * 2.05; if (Math.floor(this.phase / Math.PI) !== was && this.speed > 0.6) this.onStep?.();
    const bob = this.calm ? 0 : Math.min(1, this.speed / 3.5); this.cam.position.set(this.pos.x + Math.cos(this.phase) * 0.014 * bob * c, this.pos.y + this.eye - Math.abs(Math.sin(this.phase)) * 0.032 * bob, this.pos.z - Math.cos(this.phase) * 0.014 * bob * s); this.cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }
}
