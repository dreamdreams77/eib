// What every place has: a frame on the ring, geometry, lamps, things to notice and facets that change.
import * as THREE from 'three';
import type { Game } from '../Game';
import type { PlaceId } from '../content/ring';
import { RING_R, placeAngle } from './layout';
import { Kit } from '../gfx/Kit';
import { Foliage } from '../gfx/foliage';
import { Layer } from '../gfx/materials';
import type { Facet } from '../recognition/facets';
import type { Recognition } from '../recognition/state';
import { toLocal, toWorld, type Frame } from './Walk';

export interface Look { when?: (r: Recognition) => boolean; text: string }
export interface Thing {
  id: string; pos: THREE.Vector3; r: number; near: number; looks: Look[]; name: string; /** What it is called once something has changed. */ then?: [(r: Recognition) => boolean, string];
  when?: () => boolean; tap?: (hit: { ray: THREE.Ray }) => void; join?: () => void; /** follows a moving object */ follow?: THREE.Object3D;
}
export type ThingSpec = Omit<Thing, 'pos' | 'near' | 'looks' | 'name'> & { at: [number, number, number]; near?: number; looks: (string | Look)[]; name: string };

export abstract class Place {
  readonly frame: Frame; readonly root = new THREE.Group(); /** Seen from afar. */ readonly shell = new THREE.Group(); /** Only near. */ readonly inner = new THREE.Group();
  constructor(protected g: Game, readonly id: PlaceId | 'between', index: number) {
    const a = index < 0 ? 0 : placeAngle(index); this.frame = index < 0 ? { x: 0, z: 0, ry: 0 } : { x: Math.sin(a) * RING_R, z: Math.cos(a) * RING_R, ry: a };
    this.root.position.set(this.frame.x, 0, this.frame.z); this.root.rotation.y = this.frame.ry; this.root.add(this.shell, this.inner); this.root.updateMatrixWorld(true); g.engine.scene.add(this.root);
  }
  abstract build(): void;
  update(_dt: number, _t: number, _near: number): void {}
  protected kit(layer?: Layer) { return new Kit(layer); }
  protected leaves(layer?: Layer) { return new Foliage(layer, this.g.engine.q.leaves); }
  protected w(x: number, y: number, z: number) { const p = toWorld(this.frame, x, z); return new THREE.Vector3(p.x, y, p.z); }
  protected l(p: THREE.Vector3) { const q = toLocal(this.frame, p.x, p.z); return new THREE.Vector3(q.x, p.y, q.z); }
  get player() { return this.l(this.g.player.pos); }
  distance() { return Math.hypot(this.g.player.pos.x - this.frame.x, this.g.player.pos.z - this.frame.z); }
  protected thing(s: ThingSpec) { const t: Thing = { ...s, id: s.id.includes('.') ? s.id : `${this.id}.${s.id}`, pos: this.w(...s.at), near: s.near ?? 4.6, looks: s.looks.map(x => (typeof x === 'string' ? { text: x } : x)) }; this.g.things.push(t); return t; }
  protected facet(f: Facet, near = 30) { this.g.perspective.add(() => this.distance() < near, f); }
  /** Matter that condenses outward from a point when something is understood. */
  protected emerges(origin: [number, number, number], when: (r: Recognition) => boolean, make: (kit: Kit, leaves: Foliage) => void, o: { reach?: number; seconds?: number; glow?: string; near?: number; onset?: () => void; shell?: boolean } = {}) {
    const layer = new Layer(this.w(...origin), o.reach ?? 26, o.glow), kit = this.kit(layer), fo = this.leaves(layer); make(kit, fo); const into = o.shell ? this.shell : this.inner; into.add(kit.build(), fo.build());
    this.facet({ when, apply: t => layer.set(t), seconds: o.seconds ?? 5, onset: () => { this.g.score.bloom(); o.onset?.(); } }, o.near ?? 30); return layer;
  }
  protected lamp(at: [number, number, number], color: string, power: number, dist = 9, level: () => number = () => 1) { return this.g.lamps.add(this.w(...at), color, power, dist, level); }
}
