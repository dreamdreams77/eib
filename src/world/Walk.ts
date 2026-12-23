// Where feet can go. Flat shapes in the local frame of whatever owns them; no physics engine needed.
export interface Frame { x: number; z: number; ry: number }
type Test = (x: number, z: number) => number | null; // height, or null when outside
interface Region { f: Frame; test: Test; on?: () => boolean }
interface Block { f: Frame; hit: (x: number, z: number, r: number) => boolean; on?: () => boolean; reach: number }
export const toLocal = (f: Frame, x: number, z: number) => { const dx = x - f.x, dz = z - f.z, c = Math.cos(f.ry), s = Math.sin(f.ry); return { x: dx * c - dz * s, z: dx * s + dz * c }; };
export const toWorld = (f: Frame, x: number, z: number) => { const c = Math.cos(f.ry), s = Math.sin(f.ry); return { x: f.x + x * c + z * s, z: f.z - x * s + z * c }; };

export class Walk {
  private regions: Region[] = []; private blocks: Block[] = [];
  region(f: Frame, test: Test, on?: () => boolean) { this.regions.push({ f, test, on }); }
  disc(f: Frame, x: number, z: number, r: number, y = 0, on?: () => boolean) { this.region(f, (a, b) => (Math.hypot(a - x, b - z) < r ? y : null), on); }
  /** A strip between two world points with an optional rise in the middle. */
  strip(a: { x: number; z: number }, b: { x: number; z: number }, w: number, rise = 0, on?: () => boolean) {
    const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L; this.region({ x: 0, z: 0, ry: 0 }, (x, z) => { const px = x - a.x, pz = z - a.z, t = px * ux + pz * uz, s = Math.abs(px * uz - pz * ux); return t >= -0.4 && t <= L + 0.4 && s < w / 2 ? Math.sin(Math.max(0, Math.min(1, t / L)) * Math.PI) * rise : null; }, on);
  }
  circle(f: Frame, x: number, z: number, r: number, on?: () => boolean) { this.blocks.push({ f, on, reach: Math.hypot(x, z) + r + 1, hit: (a, b, q) => Math.hypot(a - x, b - z) < r + q }); }
  box(f: Frame, x: number, z: number, w: number, d: number, on?: () => boolean, ry = 0) { const c = Math.cos(ry), s = Math.sin(ry); this.blocks.push({ f, on, reach: Math.hypot(x, z) + w + d + 1, hit: (a, b, q) => { const dx = a - x, dz = b - z, lx = dx * c - dz * s, lz = dx * s + dz * c; return Math.abs(lx) < w / 2 + q && Math.abs(lz) < d / 2 + q; } }); }
  /** A round wall with doorways at the given angles (from +z toward +x) and half-width in metres. */
  wall(f: Frame, R: number, doors: number[], half: number) { this.blocks.push({ f, reach: R + 2, hit: (a, b, q) => { const r = Math.hypot(a, b); if (Math.abs(r - R) > 0.25 + q) return false; return !doors.some(d => { const along = Math.sin(d) * a + Math.cos(d) * b, side = Math.abs(Math.cos(d) * a - Math.sin(d) * b); return along > 0 && side < half - q * 0.5; }); } }); }

  height(x: number, z: number): number | null { let h: number | null = null; for (const r of this.regions) { if (r.on && !r.on()) continue; const l = toLocal(r.f, x, z), y = r.test(l.x, l.z); if (y !== null && (h === null || y > h)) h = y; } return h; }
  free(x: number, z: number, r = 0.3) { if (this.height(x, z) === null) return false; for (const b of this.blocks) { if (b.on && !b.on()) continue; const l = toLocal(b.f, x, z); if (Math.hypot(l.x, l.z) < b.reach && b.hit(l.x, l.z, r)) return false; } return true; }
  /** Move with sliding. Returns the new position. */
  move(x: number, z: number, dx: number, dz: number) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.12)); dx /= n; dz /= n;
    for (let i = 0; i < n; i++) {
      if (this.free(x + dx, z + dz)) { x += dx; z += dz; continue; }
      let ok = false; const l = Math.hypot(dx, dz); for (const a of [0.35, -0.35, 0.75, -0.75, 1.15, -1.15]) { const c = Math.cos(a), s = Math.sin(a), nx = dx * c - dz * s, nz = dx * s + dz * c; if (this.free(x + nx * c, z + nz * c)) { x += nx * c; z += nz * c; ok = true; break; } } if (!ok || !l) break;
    }
    return { x, z };
  }
}
