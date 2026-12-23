// Ways between places. They grow when something is understood: seven round the ring, seven to the middle.
import * as THREE from 'three';
import type { Game } from '../Game';
import { PLACES, RING, type PlaceId } from '../content/ring';
import type { UnderstandingId } from '../content/threads';
import { Kit } from '../gfx/Kit';
import { Foliage } from '../gfx/foliage';
import { Layer } from '../gfx/materials';
import { hang, lantern, v3 } from '../gfx/forms';
import { rng } from '../gfx/noise';
import { CENTRE_R, RING_R, placeAngle } from './layout';
import { toWorld } from './Walk';

const OPENS: UnderstandingId[] = ['expected', 'listening', 'onething', 'standing', 'kept', 'away', 'here'];
const STYLE: Record<PlaceId, { deck: 'planks' | 'stone' | 'marble'; c: string; rail: string; leaf: string }> = {
  arrival: { deck: 'planks', c: '#b98658', rail: '#3f5a50', leaf: '#6f9a4a' }, house: { deck: 'planks', c: '#7a5440', rail: '#3a2c3e', leaf: '#4c7a62' }, garden: { deck: 'stone', c: '#7f9695', rail: '#38504f', leaf: '#4a9a8a' }, observatory: { deck: 'stone', c: '#8a8c9c', rail: '#4a4d66', leaf: '#4f7a8a' }, archive: { deck: 'stone', c: '#a8a294', rail: '#6a5a44', leaf: '#6fa25a' }, unseen: { deck: 'marble', c: '#e6dcd2', rail: '#5a7a68', leaf: '#8ab860' }, elsewhere: { deck: 'planks', c: '#a98a62', rail: '#3f5a50', leaf: '#7fae5a' } };

export function buildBridges(g: Game) {
  PLACES.forEach((id, i) => {
    const f = (k: number) => { const a = placeAngle(k); return { x: Math.sin(a) * RING_R, z: Math.cos(a) * RING_R, ry: a }; }, A = toWorld(f(i), 19.2, 0), B = toWorld(f(i + 1), -19.2, 0), u = OPENS[i], st = STYLE[id], r = rng(i + 40);
    const a = v3(A.x, 0, A.z), b = v3(B.x, 0, B.z), L = a.distanceTo(b), dir = b.clone().sub(a).normalize(), side = v3(dir.z, 0, -dir.x), yaw = Math.atan2(dir.x, dir.z), rise = 1.6, W = 2.5, y = (t: number) => Math.sin(t * Math.PI) * rise, layer = new Layer(a, L + 6, RING[id].color), k = new Kit(layer), fo = new Foliage(layer, g.engine.q.leaves);
    const n = Math.round(L / 0.52); for (let j = 0; j < n; j++) { const t = (j + 0.5) / n, p = a.clone().lerp(b, t), sl = Math.atan2(y(t + 0.01) - y(t - 0.01), L * 0.02); k.soft(st.deck, W + (r() - 0.5) * 0.12, 0.1, L / n - 0.025, { m: new THREE.Matrix4().compose(v3(p.x, y(t) - 0.05, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-sl, yaw, 0, 'YXZ')), v3(1, 1, 1)), c: new THREE.Color(st.c).multiplyScalar(0.82 + r() * 0.3) }); }
    for (const s of [-1, 1]) { const at = (t: number, h: number) => { const p = a.clone().lerp(b, t).addScaledVector(side, s * (W / 2 + 0.05)); return [p.x, y(t) + h, p.z] as [number, number, number]; }, m = 14; k.tube('iron', Array.from({ length: m + 1 }, (_, j) => at(j / m, 1)), 0.045, { c: st.rail }, 48, 7); k.tube('iron', Array.from({ length: m + 1 }, (_, j) => at(j / m, -0.22)), 0.13, { c: st.rail }, 40, 6); k.tube('iron', Array.from({ length: m + 1 }, (_, j) => at(j / m, -0.4 - Math.pow(1 - Math.abs(j / m - 0.5) * 2, 0.6) * -0.2 - Math.abs(j / m - 0.5) * 5)), 0.09, { c: st.rail }, 40, 6);
      for (let j = 0; j <= m; j++) { const t = j / m, q = at(t, 0); k.bar('iron', v3(q[0], q[1] - 0.25, q[2]), v3(q[0], q[1] + 1.05, q[2]), 0.035, { c: st.rail }); k.bar('iron', v3(q[0], q[1] - 0.2, q[2]), v3(q[0], q[1] - 0.35 - Math.abs(t - 0.5) * 4.6, q[2]), 0.03, { c: st.rail }); if (j < m) { const q2 = at((j + 0.5) / m, 0.52); k.ring('iron', 0.33, 0.018, { p: q2, r: [0, yaw + Math.PI / 2, 0], c: st.rail }, 18); } hang(fo, 'ivy', [{ x: q[0], y: q[1] + (r() > 0.6 ? 1.02 : -0.1), z: q[2] }], 1.5, st.leaf, r, 0.95); }
      for (const t of [0.06, 0.36, 0.64, 0.94]) { const q = at(t, 0); k.bar('iron', v3(...q), v3(q[0], q[1] + 2.15, q[2]), 0.05, { c: st.rail }); lantern(k, q[0], q[1] + 2.12, q[2], 0.95, RING[id].color, 3); } }
    const grp = new THREE.Group(); grp.add(k.build(), fo.build()); g.outside.push(grp); g.engine.scene.add(grp); const on = () => g.r.has(u), mid = a.clone().lerp(b, 0.5); for (const t of [0.06, 0.5, 0.94]) { const p = a.clone().lerp(b, t); g.lamps.add(v3(p.x, y(t) + 2, p.z), RING[id].color, 5, 9, () => (on() ? 1 : 0)); }
    g.walk.strip(A, B, W - 0.3, rise, on); g.perspective.add(() => mid.distanceTo(g.player.pos) < 60, { when: () => on(), apply: t => layer.set(t), seconds: 5, onset: () => g.score.bloom() });
    // The inward path: stepping stones that rise when the last place is understood.
    const C = toWorld(f(i), 0, -19.2), D = { x: Math.sin(placeAngle(i)) * (CENTRE_R - 1), z: Math.cos(placeAngle(i)) * (CENTRE_R - 1) }, l2 = new Layer(v3(C.x, 0, C.z), 60, RING[id].color), k2 = new Kit(l2), c = v3(C.x, 0, C.z), d = v3(D.x, 0, D.z), L2 = c.distanceTo(d), m2 = Math.round(L2 / 1.25);
    for (let j = 0; j <= m2; j++) { const p = c.clone().lerp(d, j / m2), w = 1 + r() * 0.25; k2.lathe('marble', [[0, -0.75 - r() * 0.7], [w * 0.4, -0.45], [w * 0.95, -0.12], [w, -0.03], [w * 0.97, 0], [0, 0]], { p: [p.x, 0, p.z], r: [0, r() * 6, 0], c: new THREE.Color('#e8ddd8').lerp(new THREE.Color(RING[id].color), 0.22) }, 11); if (j % 3 === 1) for (const s of [-1, 1]) { const q = p.clone().add(v3(Math.cos(placeAngle(i)) * s * 1.5, 0.35 + r() * 0.3, -Math.sin(placeAngle(i)) * s * 1.5)); k2.ball('glow', 0.06, { p: q.toArray() as never, c: RING[id].color, glow: 3 }, 8); } }
    const g2 = new THREE.Group(); g2.add(k2.build()); g.outside.push(g2); g.engine.scene.add(g2); g.walk.strip(C, D, 1.9, 0, () => g.r.has('here')); g.perspective.add(() => c.distanceTo(g.player.pos) < 40, { when: () => g.r.has('here'), apply: t => l2.set(t), seconds: 7 });
  });
}
