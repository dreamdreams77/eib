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
export interface Pack { v: 1; observations: Observation[] }

export function readPack(o: unknown): Pack | null {
  const p = o as Pack; if (p?.v !== 1 || !Array.isArray(p.observations)) return null;
  return { v: 1, observations: p.observations.filter(x => x && x.approved === true && x.slot in SLOTS && typeof x.title === 'string' && Array.isArray(x.lines) && x.lines.every(l => typeof l === 'string')) };
}
const b64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
/** A phrase is easier to type than to remember exactly: ignore case, punctuation and extra spaces. */
export const tidyPhrase = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export async function unseal(sealed: { v: number; salt: string; iv: string; data: string; rounds: number }, phrase: string): Promise<Pack | null> {
  try {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidyPhrase(phrase)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(sealed.salt), iterations: sealed.rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return readPack(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(sealed.iv) }, key, b64(sealed.data)))));
  } catch { return null; }
}
export async function findSealed() { try { const r = await fetch('sealed.json'); if (!r.ok || !/json/.test(r.headers.get('content-type') ?? '')) return null; return await r.json(); } catch { return null; } }
const KEEP = 'eib.pack';
export const keepPack = (p: Pack) => { try { localStorage.setItem(KEEP, JSON.stringify(p)); } catch { /* fine: it can be opened again */ } };
export const keptPack = () => { try { return readPack(JSON.parse(localStorage.getItem(KEEP) ?? 'null')); } catch { return null; } };
