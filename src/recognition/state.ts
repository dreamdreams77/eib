// The memory of the world. Pure: no rendering, no DOM. Everything the player has noticed, tried and understood.
import { BUBBLES, GOALS, HINTS, ORDER, UNDERSTANDINGS, type BubbleId, type GoalId, type UnderstandingId } from '../content/threads';

export type Stage = 'unseen' | 'noticed' | 'curious' | 'investigated' | 'understood';
const STAGES: Stage[] = ['unseen', 'noticed', 'curious', 'investigated', 'understood'];

export interface Memory {
  v: 1;
  things: Record<string, Stage>;
  bubbles: BubbleId[];          // currently carried
  spent: BubbleId[];            // already joined to something
  understood: UnderstandingId[];
  steps: Partial<Record<GoalId, string[]>>;
  told: string[];               // observations and second looks already met
  dials: Record<string, number>; // positions of things that turn
  at: { x: number; z: number; yaw: number } | null;
  hints: Record<string, number>;
}
export const blank = (): Memory => ({ v: 1, things: {}, bubbles: [], spent: [], understood: [], steps: {}, told: [], dials: {}, at: null, hints: {} });

export type RecognitionEvent =
  | { type: 'stage'; id: string; stage: Stage }
  | { type: 'bubble'; id: BubbleId }
  | { type: 'step'; goal: GoalId; step: string; done: boolean }
  | { type: 'connect'; bubble: BubbleId; thing: string }
  | { type: 'understood'; id: UnderstandingId };

export class Recognition {
  held: BubbleId | null = null;
  private subs = new Set<(e: RecognitionEvent) => void>();
  constructor(public m: Memory = blank()) {}
  on(f: (e: RecognitionEvent) => void) { this.subs.add(f); return () => this.subs.delete(f); }
  private emit(e: RecognitionEvent) { for (const f of this.subs) f(e); }

  stage(id: string): Stage { return this.m.things[id] ?? 'unseen'; }
  /** Attention only deepens. */
  advance(id: string, to: Stage) {
    if (STAGES.indexOf(to) <= STAGES.indexOf(this.stage(id))) return false;
    this.m.things[id] = to; this.emit({ type: 'stage', id, stage: to }); return true;
  }
  has(u: UnderstandingId) { return this.m.understood.includes(u); }
  get depth() { return this.m.understood.length; }

  give(b: BubbleId) {
    if (this.m.bubbles.includes(b) || this.m.spent.includes(b)) return false;
    this.m.bubbles.push(b); this.emit({ type: 'bubble', id: b }); return true;
  }
  hold(b: BubbleId | null) { this.held = b && this.m.bubbles.includes(b) ? b : null; return this.held; }
  /** Offer what is held to a thing. */
  offer(thing: string): 'joined' | 'no' | 'empty' {
    const b = this.held; if (!b) return 'empty';
    if (BUBBLES[b].opens !== thing) return 'no';
    this.m.bubbles = this.m.bubbles.filter(x => x !== b); this.m.spent.push(b); this.held = null;
    this.advance(thing, 'investigated'); this.emit({ type: 'connect', bubble: b, thing }); return 'joined';
  }
  joined(b: BubbleId) { return this.m.spent.includes(b); }

  step(goal: GoalId, step: string) {
    const list = (this.m.steps[goal] ??= []);
    if (list.includes(step) || !(GOALS[goal] as readonly string[]).includes(step)) return false;
    list.push(step); this.emit({ type: 'step', goal, step, done: this.done(goal) }); return true;
  }
  unstep(goal: GoalId, step: string) { const l = this.m.steps[goal]; if (l) this.m.steps[goal] = l.filter(s => s !== step); }
  stepped(goal: GoalId, step: string) { return this.m.steps[goal]?.includes(step) ?? false; }
  count(goal: GoalId) { return this.m.steps[goal]?.length ?? 0; }
  done(goal: GoalId) { return this.count(goal) === GOALS[goal].length; }

  understand(u: UnderstandingId) {
    if (this.has(u)) return false;
    this.m.understood.push(u); this.emit({ type: 'understood', id: u });
    const g = UNDERSTANDINGS[u].gives; if (g) this.give(g);
    return true;
  }
  tell(id: string) { if (this.m.told.includes(id)) return false; this.m.told.push(id); return true; }

  /** Understanding arrives a breath after the last step. If the world was closed inside that breath, catch up. */
  settle() {
    const due: [boolean, UnderstandingId][] = [[this.joined('house'), 'expected'], [this.done('room'), 'listening'], [this.done('chords'), 'onething'], [this.done('alignments'), 'standing'], [this.done('marks'), 'kept'], [this.done('shy'), 'away'], [this.joined('picture'), 'here'], [this.done('notes'), 'between']];
    for (const [ready, u] of due) if (ready) this.understand(u);
  }
  /** The next open question, with a hint that gets plainer each time it is asked for. */
  hint(): string {
    const next = ORDER.find(u => !this.has(u));
    if (!next) return 'Nothing is asking for you now. Go wherever you like.';
    const h = HINTS.find(x => x.when === next && (!x.need || !this.met(x.need)));
    if (!h) return '';
    const key = next + (h.need ?? ''), n = this.m.hints[key] ?? 0;
    this.m.hints[key] = Math.min(2, n + 1);
    return h.lines[n];
  }
  /** `goal:x` is met when finished; `bubble:x` is met when it has been joined to its place. */
  private met(need: string) { const [k, v] = need.split(':'); return k === 'goal' ? this.done(v as GoalId) : this.joined(v as BubbleId); }
}

/** Accept only a well-formed save; anything else starts fresh rather than half-loading. */
export function parseMemory(raw: string | null): Memory | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw);
    if (o?.v !== 1 || typeof o.things !== 'object' || !Array.isArray(o.bubbles) || !Array.isArray(o.understood)) return null;
    const m: Memory = { ...blank(), ...o };
    m.bubbles = m.bubbles.filter(b => b in BUBBLES); m.understood = m.understood.filter(u => u in UNDERSTANDINGS);
    if (m.at && ![m.at.x, m.at.z, m.at.yaw].every(Number.isFinite)) m.at = null;
    return m;
  } catch { return null; }
}
