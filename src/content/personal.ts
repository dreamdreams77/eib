// Real observations about a real person. This file holds none: only the shape they take, and how a sealed pack opens.
// See docs/PERSONAL_CONTENT.md.
export const SLOTS = {
  'arrival.can': 'The watering can by the tree',
  'house.shelf': 'The seven small houses on the shelf',
  'garden.melody': 'The piano, after it wakes: can play a short melody of its own',
  'observatory.dial': 'The brass star dial',
  'archive.letter': 'An unlabelled bubble that drifts up when the five things are done',
  'unseen.bench': 'The bench among the flowers. Words appear only once you look away and back',
  'elsewhere.reflection': 'The mirror beside the frame',
  'between.letter': 'The letter under the willow',
} as const;
export type SlotId = keyof typeof SLOTS;
export interface Observation { slot: SlotId; title: string; lines: string[]; /** MIDI notes and lengths in beats, for the piano */ melody?: [number, number][]; approved: true }
/** Things made for one person, that they can do rather than read. Each exists only if the pack holds its words. */
export const GIFTS = {
  teddies: 'Arrival: a bear on its own, and two that have room',
  rice: 'Curiosity House: a pot on a small stove, and some patience',
  decks: 'Sound Garden: two turntables and a crate of records',
  singing: 'Sound Garden: a microphone that plays a real recording',
  windows: 'Observatory: two small rooms and one moon',
  dice: 'Archive: a very short roleplaying adventure',
  duel: 'Archive: a contest of terrible puns, against an egg',
  footsteps: 'Unseen Garden: a blank book, and what grows behind you',
  workbench: 'Somewhere Else: the last night of a year, and some loose ideas',
  hammock: 'The willow: somewhere to meet, morning and night',
  clock: 'The willow: a clock that is looking for a time',
} as const;
export type GiftId = keyof typeof GIFTS;
export interface Roll { label: string; high: string; low: string }
export interface Scene { text: string[]; choose: Roll[] }
/** One exchange in the duel. `force` is what gets said in the end, whichever answer came first. */
export interface Round { text: string[]; choose: { label: string; reply: string }[]; force?: { nudge: string[]; label: string } }
export interface Voice { title: string; /** base64 audio, put there by the seal tool */ data: string; lines: string[] }
export interface GiftWords { gift: GiftId; title: string; say: Record<string, string[]>; scenes?: Scene[]; rounds?: Round[]; records?: { title: string; color: string; lines: string[] }[]; voices?: Voice[]; approved: true }
export interface Pack { v: 1; observations: Observation[]; gifts: GiftWords[] }

export function readPack(o: unknown): Pack | null {
  const p = o as Pack; if (p?.v !== 1 || !Array.isArray(p.observations)) return null;
  const words = (l: unknown): l is string[] => Array.isArray(l) && l.every(x => typeof x === 'string');
  const gifts = (Array.isArray(p.gifts) ? p.gifts : []).filter(x => x && x.approved === true && x.gift in GIFTS && typeof x.title === 'string' && x.say && Object.values(x.say).every(words));
  return { v: 1, gifts, observations: p.observations.filter(x => x && x.approved === true && x.slot in SLOTS && typeof x.title === 'string' && Array.isArray(x.lines) && x.lines.every(l => typeof l === 'string')) };
}
const b64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
/** A phrase is easier to type than to remember exactly: ignore case, punctuation and extra spaces. */
export const tidyPhrase = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export interface Sealed { v: number; salt: string; iv: string; data: string; rounds: number }
export async function unseal(sealed: Sealed, phrase: string): Promise<Pack | null> {
  try {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidyPhrase(phrase)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(sealed.salt), iterations: sealed.rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return readPack(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(sealed.iv) }, key, b64(sealed.data)))));
  } catch { return null; }
}
export async function findSealed(): Promise<Sealed | null> { try { const r = await fetch('sealed.json'); if (!r.ok || !/json/.test(r.headers.get('content-type') ?? '')) return null; return await r.json(); } catch { return null; } }
/** A copy published on purpose without a lock carries its words beside it. */
export async function plainPack(): Promise<Pack | null> { try { const r = await fetch('words.json', { cache: 'no-cache' }); if (!r.ok || !/json/.test(r.headers.get('content-type') ?? '')) return null; return readPack(await r.json()); } catch { return null; } }
// Once opened it stays open on this device. Recordings make it too big for localStorage.
// The phrase is kept too, so a pack that is sealed again later (a new letter, say) opens by itself.
interface Kept { salt: string; phrase: string; pack: Pack }
const store = <T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => new Promise<T | null>(done => {
  try { const o = indexedDB.open('eib', 1); o.onupgradeneeded = () => o.result.createObjectStore('kept'); o.onerror = () => done(null); o.onsuccess = () => { const q = f(o.result.transaction('kept', mode).objectStore('kept')); q.onsuccess = () => done(q.result); q.onerror = () => done(null); }; } catch { done(null); }
});
export const keepPack = (pack: Pack, sealed: Sealed, phrase: string) => store('readwrite', s => s.put({ salt: sealed.salt, phrase, pack } satisfies Kept, 'pack'));
/** What this device can already open, given what is published now and anything written after the # in the link. */
export async function openedPack(sealed: Sealed | null, hash = ''): Promise<Pack | null> {
  const kept = (await store('readonly', s => s.get('pack'))) as Kept | null; let said = ''; try { said = decodeURIComponent(hash.replace(/^#/, '')).replace(/[-_+]/g, ' '); } catch { /* a mangled link is just no phrase */ }
  if (!sealed) return kept ? readPack(kept.pack) : null; if (kept?.salt === sealed.salt) return readPack(kept.pack);
  for (const phrase of [said, kept?.phrase]) if (phrase) { const p = await unseal(sealed, phrase); if (p) { await keepPack(p, sealed, phrase); return p; } }
  return null;
}
