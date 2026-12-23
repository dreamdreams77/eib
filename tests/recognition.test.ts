import { describe, expect, it } from 'vitest';
import { PLACES, RING, chordIndex } from '../src/content/ring';
import { BUBBLES, GOALS, HINTS, ORDER, UNDERSTANDINGS, type BubbleId, type GoalId } from '../src/content/threads';
import { Recognition, blank, parseMemory } from '../src/recognition/state';
import { Perspective } from '../src/recognition/facets';

const pcs = (n: number[]) => new Set(n.map(x => x % 12));
describe('the ring', () => {
  it('is a chain of chords one note apart that closes', () => {
    PLACES.forEach((p, i) => {
      const a = pcs(RING[p].chord), b = pcs(RING[PLACES[(i + 1) % 7]].chord);
      expect([...a].filter(x => b.has(x)).length).toBe(2);
      expect(chordIndex(RING[p].chord)).toBe(i);
    });
    expect(pcs(PLACES.flatMap(p => RING[p].chord)).size).toBe(7);
  });
  it('rejects notes that are not a chord', () => { expect(chordIndex([60, 62, 64])).toBe(-1); expect(chordIndex([60, 60, 64])).toBe(-1); });
});

describe('recognition', () => {
  it('can be played from start to finish, each bubble carried onward exactly once', () => {
    const r = new Recognition(); const goal = (g: GoalId) => GOALS[g].forEach(s => r.step(g, s));
    const join = (b: BubbleId) => { expect(r.hold(b)).toBe(b); expect(r.offer(BUBBLES[b].opens)).toBe('joined'); };
    goal('mirrors'); r.give('house'); join('house'); r.understand('expected');
    goal('room'); r.understand('listening'); join('tune'); goal('chords'); r.understand('onething');
    join('lights'); goal('alignments'); r.understand('standing'); join('key'); goal('marks'); r.understand('kept');
    join('seed'); goal('shy'); r.understand('away'); goal('rooms'); join('picture'); r.understand('here');
    goal('notes'); r.understand('between');
    expect(r.m.understood).toEqual(ORDER); expect(r.m.bubbles).toEqual([]); expect(r.m.spent.length).toBe(Object.keys(BUBBLES).length);
  });
  it('costs nothing to be wrong', () => {
    const r = new Recognition(); r.give('house'); r.hold('house');
    expect(r.offer('garden.piano')).toBe('no'); expect(r.held).toBe('house'); expect(r.m.bubbles).toEqual(['house']);
  });
  it('never forgets attention', () => { const r = new Recognition(); r.advance('a', 'curious'); expect(r.advance('a', 'noticed')).toBe(false); expect(r.stage('a')).toBe('curious'); });
  it('always has a hint while something is open, and it gets plainer', () => {
    const r = new Recognition(); const a = r.hint(), b = r.hint(), c = r.hint(); expect(new Set([a, b, c]).size).toBe(3); expect(r.hint()).toBe(c);
    for (const u of ORDER) { expect(HINTS.some(h => h.when === u && !h.need)).toBe(true); expect(r.hint().length).toBeGreaterThan(5); r.understand(u); }
    expect(UNDERSTANDINGS.between.lines.length).toBeGreaterThan(0);
  });
});

describe('saves', () => {
  it('round-trips and refuses damage', () => {
    const m = blank(); m.understood.push('expected'); expect(parseMemory(JSON.stringify(m))).toEqual(m);
    for (const bad of [null, '', '{', '{"v":2}', '[]', '{"v":1,"things":{}}']) expect(parseMemory(bad)).toBeNull();
  });
});

describe('perspective', () => {
  it('waits until the player can see it, and restores settled', () => {
    const r = new Recognition(); const p = new Perspective(r); let near = false, v = -1, onset = 0;
    p.add(() => near, { when: x => x.has('expected'), apply: t => (v = t), seconds: 1, onset: () => onset++ });
    r.understand('expected'); p.update(5); expect(v).toBe(0); near = true; p.update(.5); expect(v).toBeCloseTo(.5); p.update(1); expect(v).toBe(1); expect(onset).toBe(1);
    const q = new Perspective(r); let w = -1, o2 = 0; q.add(() => true, { when: x => x.has('expected'), apply: t => (w = t), onset: () => o2++ }); expect(w).toBe(1); q.update(1); expect(o2).toBe(0);
  });
});
