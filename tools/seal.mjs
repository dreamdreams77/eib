// Locks private/personal.json into public/sealed.json so real words never sit in the repository in the open.
// npm run seal            asks for the phrase
// EIB_PHRASE="…" npm run seal
// npm run words           no lock: writes dist/words.json, readable by anyone who can reach the published copy
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { pathToFileURL } from 'node:url';
import { join, normalize } from 'node:path';

/** Must match tidyPhrase in src/content/personal.ts. */
export const tidy = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export async function seal(observations, phrase, rounds = 600000, gifts = []) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), b64 = b => Buffer.from(b).toString('base64');
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidy(phrase)), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  return { v: 1, rounds, salt: b64(salt), iv: b64(iv), data: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ v: 1, observations, gifts })))) };
}
async function main() {
  const from = 'private/personal.json'; if (!existsSync(from)) { console.error(`There is no ${from} yet. docs/PERSONAL_CONTENT.md has a template.`); process.exit(1); }
  const file = JSON.parse(readFileSync(from, 'utf8')), name = o => o.slot ?? o.gift, all = [...(file.observations ?? []), ...(file.gifts ?? [])], yes = all.filter(o => o.approved === true), ok = yes.filter(o => o.slot), gifts = [];
  for (const o of all) if (o.approved !== true) console.log(`Left out, not approved: ${name(o)}`);
  // Recordings: { "file": "voice/song.mp3" } inside private/ becomes part of the sealed pack.
  for (const o of yes.filter(o => o.gift)) { const voices = []; for (const v of o.voices ?? []) { const at = join('private', normalize(v.file ?? '').replace(/^(\.\.[/\\])+/, '')); if (!v.file || !existsSync(at)) { console.log(`No recording at ${at} yet`); continue; } voices.push({ title: v.title ?? '', lines: v.lines ?? [], data: readFileSync(at).toString('base64') }); } if (o.gift === 'singing' && !voices.length) console.log('The microphone will be there, but with nothing to play yet'); gifts.push({ ...o, voices }); }
  if (!ok.length && !gifts.length) { console.error('Nothing is approved, so nothing was sealed.'); process.exit(1); }
  if (process.argv.includes('--open')) { writeFileSync('dist/words.json', JSON.stringify({ v: 1, observations: ok, gifts })); console.log(`Wrote ${ok.length + gifts.length} without a lock`); return; }
  let phrase = process.env.EIB_PHRASE; if (!phrase) { const r = createInterface({ input: process.stdin, output: process.stdout }); phrase = await r.question('Phrase to seal it with: '); r.close(); }
  if (tidy(phrase).length < 16) { console.error('Too short. Anyone can download the sealed file and guess at it forever, so use a phrase of several words (16 letters or more).'); process.exit(1); }
  mkdirSync('public', { recursive: true }); writeFileSync('public/sealed.json', JSON.stringify(await seal(ok, phrase, 600000, gifts))); console.log(`Sealed ${ok.length + gifts.length}: ${[...ok, ...gifts].map(name).join(', ')}. Capitals and punctuation in the phrase don’t matter.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
