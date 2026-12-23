// Everything meets here: attention becomes recognition, recognition becomes change.
import * as THREE from 'three';
import { Engine, type Tier } from './core/Engine';
import { Input } from './core/Input';
import { Player } from './core/Player';
import { saveSettings, type Settings } from './core/Settings';
import { Score } from './audio/Score';
import { shared } from './gfx/materials';
import { setSurfaceSize } from './gfx/surfaces';
import { Sky } from './gfx/sky';
import { damp } from './gfx/noise';
import { PLACES, RING } from './content/ring';
import { BUBBLES, UNDERSTANDINGS, type BubbleId, type UnderstandingId } from './content/threads';
import type { GiftId, Observation, Pack, SlotId } from './content/personal';
import { Recognition, blank, parseMemory } from './recognition/state';
import { Perspective } from './recognition/facets';
import { Walk } from './world/Walk';
import { Lamps } from './world/Lamps';
import { Moth } from './world/Moth';
import { HeldBubble } from './world/HeldBubble';
import { CENTRE_R, RING_R, ringAt } from './world/layout';
import type { Place, Thing } from './world/Place';
import { Hud } from './ui/Hud';

const SAVE = 'eib.memory';
const WRONG = ['They look at each other politely. Nothing to say.', 'Not this. But it was worth asking.', 'It dims a little, then forgives you. Somewhere else.', 'Close, or not close at all. Hard to tell with these.'];

export class Game {
  readonly engine: Engine; readonly input: Input; readonly player: Player; readonly walk = new Walk(); readonly score = new Score(); readonly sky: Sky; readonly hud: Hud; readonly r: Recognition; readonly perspective: Perspective; readonly lamps: Lamps; readonly moth: Moth; readonly held: HeldBubble;
  things: Thing[] = []; places: Place[] = []; pack: Pack | null = null; time = 0; ring = 0; inside = 0; started = false;
  /** While set, dragging turns an object instead of the head. */
  grab: ((dx: number, dy: number, tap: boolean) => void) | null = null;
  /** While set, the eye leans in toward something small. */
  lean: { eye: THREE.Vector3; at: THREE.Vector3 } | null = null; private leanK = 0; private leaned: { eye: THREE.Vector3; at: THREE.Vector3 } | null = null;
  /** Set by the mirrored rooms, where ring position means nothing. */
  pocket: { ring: number } | null = null; readonly outside: THREE.Object3D[] = [];
  floor: (() => 'stone' | 'wood' | 'grass' | 'water') = () => 'stone'; wet = 0;
  private focus: Thing | null = null; private dwell = 0; private dirty = 0; private lastRing = -1; private ray = new THREE.Raycaster(); private hintAt: { p: THREE.Vector3; t: number } | null = null; private wrong = 0;

  constructor(canvas: HTMLCanvasElement, public settings: Settings, tier: Tier | 'auto') {
    this.engine = new Engine(canvas, tier); setSurfaceSize(this.engine.q.texture); this.sky = new Sky(this.engine.renderer, this.engine.scene, this.engine.q.shadow); this.input = new Input(canvas, document.getElementById('knob')!); this.player = new Player(this.engine.camera, this.walk);
    let raw: string | null = null; try { raw = localStorage.getItem(SAVE); } catch { /* private mode */ } this.r = new Recognition(parseMemory(raw) ?? blank()); this.perspective = new Perspective(this.r); this.lamps = new Lamps(this.engine.scene, this.engine.q.lamps); this.moth = new Moth(this.engine.scene); this.hud = new Hud(settings);
    this.engine.scene.add(this.engine.camera); this.held = new HeldBubble(this.engine.camera); this.apply({});
    this.player.onStep = () => this.score.step(this.floor());
    this.r.on(e => { this.dirty = 0.4; if (e.type === 'bubble') { this.score.bubble(); this.hud.say([`${BUBBLES[e.id].name}.`, BUBBLES[e.id].line], false); } if (e.type === 'understood') { this.score.understood(); this.hud.understood(e.id); this.engine.u.uPulse.value = this.settings.calm ? 0 : 1; } });
    this.hud.onHold = b => { this.r.hold(this.r.held === b ? null : b); this.score.click(); if (this.r.held) this.hud.say(BUBBLES[b].line); }; this.hud.onSettings = s => this.apply(s); this.hud.onFresh = () => this.forget(); this.hud.onClosed = () => { this.input.enabled = true; };
    this.hud.mark.onclick = () => { if (this.focus) this.touch(this.focus, new THREE.Ray(this.engine.camera.position.clone(), this.player.forward)); this.hud.mark.blur(); };
    document.querySelectorAll<HTMLElement>('[data-sound]').forEach(b => (b.onclick = () => this.setSound(!this.sound))); addEventListener('keydown', e => { if (e.code === 'KeyM' && !e.repeat && !(e.target as HTMLElement)?.closest?.('input,textarea,select')) this.setSound(!this.sound); });
    document.getElementById('ask')!.onclick = () => this.hint(); document.getElementById('open')!.onclick = () => { this.input.enabled = false; this.hud.open(this.r, this.ring, this.foundNotes()); };
    document.addEventListener('visibilitychange', () => { this.save(); this.score.suspend(document.hidden); }); addEventListener('pagehide', () => this.save());
  }
  /** Every visit begins silent: someone may be asleep nearby. Sound comes only when it's asked for. */
  sound = false;
  setSound(on: boolean) { this.sound = on; if (on && this.settings.volume < 0.05) this.settings.volume = 0.8; this.apply({}); for (const b of document.querySelectorAll<HTMLElement>('[data-sound]')) { b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); } const l = document.querySelector('#hush span'); if (l) l.textContent = on ? 'Sound is on' : 'Sound is off'; }
  apply(s: Partial<Settings>) { Object.assign(this.settings, s); if (s.volume && !this.sound) { this.setSound(true); return; } const o = this.settings; document.documentElement.style.setProperty('--size', String(o.text)); this.score.volume(this.sound ? o.volume : 0); this.input.sensitivity = o.look; this.input.invert = o.invert; this.player.calm = o.calm; shared.uWind.value = o.calm ? 0.35 : 1; saveSettings(o); }
  save() { if (!this.started) return; if (!this.pocket) this.r.m.at = { x: this.player.pos.x, z: this.player.pos.z, yaw: this.player.yaw }; try { localStorage.setItem(SAVE, JSON.stringify(this.r.m)); } catch { /* the world still works without a memory */ } }
  forget() { this.started = false; try { localStorage.removeItem(SAVE); } catch { /* nothing to remove */ } location.reload(); }

  // Personal observations: present only when a pack has been opened.
  note(slot: SlotId): Observation | null { return this.pack?.observations.find(o => o.slot === slot) ?? null; }
  /** Show one, once it has been earned. Returns false when there isn't one, and nothing pretends otherwise. */
  tellNote(slot: SlotId) { const n = this.note(slot); if (!n) return false; this.r.tell('note:' + slot); this.dirty = 0.2; this.score.bubble(); this.hud.say(n.lines); return true; }
  /** The words for a gift, if this pack has them. */
  gift(id: GiftId) { return this.pack?.gifts.find(x => x.gift === id) ?? null; }
  /** The real time where the player is, and luck. Both can be replaced in tests. */ clock = () => new Date(); chance = () => Math.random();
  /** Night, 0..1, called down over wherever you are. */ night = 0;
  private foundNotes() { return [...this.foundGifts(), ...this.foundSlots()]; }
  private foundGifts() { return (this.pack?.gifts ?? []).filter(o => this.r.m.told.includes('gift:' + o.gift)).map(o => ({ title: o.title, text: (o.say.done ?? []).join(' ') })); }
  private foundSlots() { return (this.pack?.observations ?? []).filter(o => o.slot !== 'between.letter' && this.r.m.told.includes('note:' + o.slot)).map(o => ({ title: o.title, text: o.lines.join(' ') })); }

  understand(u: UnderstandingId) { return this.r.understand(u); }
  give(b: BubbleId) { this.r.give(b); }
  private hint() { const l = this.r.hint(); if (!l) return; this.hud.say(l); this.dirty = 0.2; const next = (['expected', 'listening', 'onething', 'standing', 'kept', 'away', 'here'] as const).find(u => !this.r.has(u)), i = next ? PLACES.indexOf(UNDERSTANDINGS[next].place as never) : -1, p = i >= 0 ? this.places[i].root.position : new THREE.Vector3(); this.hintAt = { p, t: 7 }; }

  private lookOf(t: Thing) { let i = -1; t.looks.forEach((l, k) => { if (!l.when || l.when(this.r)) i = k; }); return i; }
  private fresh(t: Thing) { const i = this.lookOf(t); return i >= 0 && !this.r.m.told.includes(`${t.id}#${i}`); }
  private notice(t: Thing) { const i = this.lookOf(t); if (i < 0) return; if (this.r.tell(`${t.id}#${i}`)) { this.r.advance(t.id, 'noticed'); this.dirty = 0.4; this.score.notice(); this.hud.say(t.looks[i].text); } }
  touch(t: Thing, ray: THREE.Ray) {
    if (this.r.held) { const o = this.r.offer(t.id); if (o === 'joined') { this.score.right(); t.join?.(); } else { this.score.no(); this.hud.say(WRONG[this.wrong++ % WRONG.length]); this.r.hold(null); } return; }
    const was = this.fresh(t); this.notice(t); this.r.advance(t.id, 'curious'); if (t.tap) t.tap({ ray }); else if (!was) { const i = this.lookOf(t); if (i >= 0) this.hud.say(t.looks[i].text); }
  }
  private at(t: Thing) { return t.follow ? t.follow.getWorldPosition(new THREE.Vector3()) : t.pos; }
  private pick(x: number, y: number) {
    this.ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1), this.engine.camera); const o = this.ray.ray, c = new THREE.Vector3(); let best: Thing | null = null, bs = 1;
    for (const t of this.things) { if (t.when && !t.when()) continue; const p = this.at(t), d = p.distanceTo(o.origin); if (d > t.near * 1.5 + 1) continue; o.closestPointToPoint(p, c); const miss = c.distanceTo(p), lim = Math.max(t.r, d * 0.045); if (o.direction.dot(p.clone().sub(o.origin)) < 0) continue; const s = miss / lim; if (s < bs) { bs = s; best = t; } }
    return best;
  }
  private attention(dt: number) {
    const cam = this.engine.camera, f = this.player.forward; let best: Thing | null = null, bs = 1e9; const h = !this.input.touch && this.input.hover && !this.input.dragging ? this.pick(this.input.hover.x, this.input.hover.y) : null;
    if (h && this.at(h).distanceTo(cam.position) < h.near) best = h; else for (const t of this.things) { if (t.when && !t.when()) continue; const p = this.at(t).clone().sub(cam.position), d = p.length(); if (d > t.near) continue; const a = p.normalize().angleTo(f), lim = Math.max(0.2, Math.atan(t.r / d) * 1.05); if (a > lim) continue; const s = a / lim + d * 0.05 - (this.fresh(t) ? 0.35 : 0) - (t === this.focus ? 0.15 : 0); if (s < bs) { bs = s; best = t; } }
    if (best !== this.focus) { this.focus = best; this.dwell = 0; } else if (best) { this.dwell += dt; if (this.dwell > 0.75 && this.fresh(best) && !this.hud.talking) this.notice(best); }
    if (best) { const p = this.at(best).clone().project(cam); this.hud.marker(p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05 ? { x: (p.x * 0.5 + 0.5) * innerWidth, y: (0.5 - p.y * 0.5) * innerHeight } : null, this.fresh(best), !!this.r.held, best.then?.[0](this.r) ? best.then[1] : best.name); } else this.hud.marker(null);
  }
  private taps() {
    const i = this.input; if (i.act) { if (this.focus) this.touch(this.focus, new THREE.Ray(this.engine.camera.position.clone(), this.player.forward)); else this.hud.skip(); return; }
    if (!i.tap) return; const t = this.pick(i.tap.x, i.tap.y);
    if (t) { const p = this.at(t), d = p.distanceTo(this.engine.camera.position); if (d <= t.near * 1.15) this.touch(t, this.ray.ray.clone()); else this.player.goal = { x: p.x, z: p.z, t: 0, last: 0 }; return; }
    if (this.hud.skip()) return; if (this.pocket) return; const o = this.ray.ray, k = (this.player.pos.y - o.origin.y) / o.direction.y; if (k > 0 && k < 22) { const x = o.origin.x + o.direction.x * k, z = o.origin.z + o.direction.z * k; this.player.goal = { x, z, t: 0, last: 0 }; } else if (this.r.held) this.r.hold(null);
  }
  frame(raw: number) {
    const dt = Math.min(raw, 0.06), P = this.player; this.time += dt; shared.uTime.value = this.time; this.input.sample(dt); if (!this.input.enabled) this.input.clear();
    if (this.grab && this.started) { const i = this.input; this.grab(i.lookX + i.moveX * dt * 1.6, i.lookY - i.moveY * dt * 1.6, !!i.tap || i.act); i.clear(); P.frozen = true; } else P.frozen = !this.started || !this.input.enabled;
    if (this.started && this.input.enabled && !this.grab) this.taps(); if (this.lean && (this.input.moveX || this.input.moveY || P.goal || (this.input.enabled && Math.abs(this.input.lookX) > 0.02))) this.lean = null;
    P.update(dt, this.input); this.input.clear(); if (this.lean) this.leaned = this.lean; this.leanK = damp(this.leanK, this.lean ? 1 : 0, 4.5, dt);
    if (this.leaned && this.leanK > 0.002) { const c = this.engine.camera, q = c.quaternion.clone(), m = new THREE.Matrix4().lookAt(this.leaned.eye, this.leaned.at, new THREE.Vector3(0, 1, 0)); c.position.lerp(this.leaned.eye, this.leanK); c.quaternion.copy(q).slerp(new THREE.Quaternion().setFromRotationMatrix(m), this.leanK); }
    const d = Math.hypot(P.pos.x, P.pos.z); this.ring = this.pocket ? this.pocket.ring : ringAt(P.pos.x, P.pos.z); this.inside = this.pocket ? 0 : 1 - THREE.MathUtils.smoothstep(d, CENTRE_R + 12, RING_R - 30);
    if (this.started && !this.grab && this.input.enabled) this.attention(dt); else this.hud.marker(null);
    const near = d < CENTRE_R + 4 ? 7 : d > RING_R - 21 ? Math.round(this.ring) % 7 : -1; if (this.started && near >= 0 && near !== this.lastRing) { this.lastRing = near; if (!this.r.m.told.includes('place:' + near)) { this.r.tell('place:' + near); this.hud.place(near === 7 ? 'The Place Between Everything' : RING[PLACES[near]].name); if (near === 2 && !this.sound) this.hud.say('This place is made of sound. If nobody’s asleep, the speaker at the top turns it on.', false); } }
    this.floor = () => 'stone'; this.wet = 0; for (const o of this.outside) o.visible = !this.pocket; this.sky.dome.visible = this.sky.sea.visible = !this.pocket;
    for (const p of this.places) { const q = p.distance(), centre = p.id === 'between'; p.shell.visible = !this.pocket; p.inner.visible = !this.pocket && q < (centre ? 82 : 62); p.update(dt, this.time, q); }
    this.sky.update(this.engine.camera.position, this.pocket ? 0.4 : this.ring, this.inside, this.pocket ? 0 : this.night); this.perspective.update(dt); this.lamps.update(P.pos, dt, this.time); this.held.update(dt, this.time, this.r.held); this.hud.bubbles(this.r.m.bubbles, this.r.held); this.hud.update(dt);
    const f = P.forward, rest = !!this.focus && this.fresh(this.focus); if (this.hintAt && (this.hintAt.t -= dt) < 0) this.hintAt = null;
    const eye = this.engine.camera, away = this.grab ? eye.getWorldDirection(new THREE.Vector3()).multiplyScalar(5).add(eye.position).add(new THREE.Vector3(Math.sin(this.time * 0.3) * 2, 1.2, Math.cos(this.time * 0.23))) : null;
    const want = away ? away : this.focus && (rest || this.dwell < 2.5) ? this.at(this.focus).clone().add(new THREE.Vector3(0, this.focus.r * 0.5 + 0.12, 0)) : this.hintAt ? P.pos.clone().add(this.hintAt.p.clone().sub(P.pos).setY(0).clampLength(0, 5)).setY(P.pos.y + 1.8) : new THREE.Vector3(P.pos.x + f.x * 2.3 + Math.cos(P.yaw) * 0.85, P.pos.y + 1.75, P.pos.z + f.z * 2.3 - Math.sin(P.yaw) * 0.85);
    this.moth.update(dt, want, rest || (!!this.focus && this.dwell < 2.5), this.settings.calm); const i = Math.round(this.ring) % 7; this.score.where(this.ring, this.inside, this.r.depth, this.sky.now.stars, damp(this.wet, this.wet, 1, dt)); void i;
    if (this.dirty > 0 && (this.dirty -= dt) <= 0) this.save(); this.engine.adapt(raw); this.engine.render(dt, this.time);
  }
}
