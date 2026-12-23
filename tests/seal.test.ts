import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript tool
import { seal, tidy } from '../tools/seal.mjs';
import { readPack, tidyPhrase, unseal } from '../src/content/personal';
import { minuteAt, partOfDay } from '../src/world/gifts/Willow';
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
describe('things made for one person', () => {
  const gift = { gift: 'clock', title: 'T', say: { look: ['placeholder'] }, approved: true };
  it('travel inside the sealed pack, and only when approved and known', async () => {
    const s = await seal([], 'seven small lamps all lit', 2000, [gift, { ...gift, approved: false }, { ...gift, gift: 'nothing' }]);
    expect(JSON.stringify(s)).not.toContain('placeholder'); expect((await unseal(s, 'seven small lamps all lit'))?.gifts.map(g => g.gift)).toEqual(['clock']);
  });
  it('still opens a pack from before there were any', () => { expect(readPack({ v: 1, observations: [] })?.gifts).toEqual([]); });
});
describe('the minutes that matter', () => {
  it('knows them morning and evening, and no others', () => { expect([minuteAt(11, 11), minuteAt(23, 11), minuteAt(0, 34), minuteAt(12, 34), minuteAt(1, 43), minuteAt(13, 43)]).toEqual(['wish', 'wish', 'also', 'also', 'love', 'love']); expect([minuteAt(1, 44), minuteAt(11, 10), minuteAt(3, 41)]).toEqual([null, null, null]); });
  it('knows night from morning', () => { expect([22, 2, 6, 11, 15].map(partOfDay)).toEqual(['night', 'night', 'morning', 'morning', 'day']); });
});
