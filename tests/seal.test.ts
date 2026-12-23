import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript tool
import { seal, tidy } from '../tools/seal.mjs';
import { readPack, tidyPhrase, unseal } from '../src/content/personal';
import { Recognition } from '../src/recognition/state';
const note = { slot: 'between.letter', title: 'T', lines: ['placeholder line'], approved: true };
describe('sealed words', () => {
  it('open with the phrase, however it is typed, and with nothing else', async () => {
    const s = await seal([note], 'Seven small lamps, all lit', 2000);
    expect(JSON.stringify(s)).not.toContain('placeholder');
    expect((await unseal(s, '  seven SMALL lamps all lit!'))?.observations[0].lines).toEqual(['placeholder line']);
    expect(await unseal(s, 'seven small lamps')).toBeNull();
  });
  it('tool and game tidy phrases the same way', () => { for (const p of ['Ça va, là-bas?', "Don't  Stop", '１２ x']) expect(tidy(p)).toBe(tidyPhrase(p)); });
  it('never load an unapproved entry', () => { expect(readPack({ v: 1, observations: [{ ...note, approved: false }, note] })?.observations).toHaveLength(1); });
});
describe('closing the world mid-breath', () => {
  it('catches up on an understanding that was due', () => { const r = new Recognition(); for (const s of ['fire', 'clock', 'painting']) r.step('room', s); r.settle(); expect(r.has('listening')).toBe(true); expect(r.m.bubbles).toContain('tune'); r.settle(); expect(r.depth).toBe(1); });
});
