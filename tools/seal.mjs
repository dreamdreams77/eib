// Locks private/personal.json into public/sealed.json so real words never sit in the repository in the open.
// npm run seal            asks for the phrase
// EIB_PHRASE="…" npm run seal
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { pathToFileURL } from 'node:url';

/** Must match tidyPhrase in src/content/personal.ts. */
export const tidy = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export async function seal(observations, phrase, rounds = 600000) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), b64 = b => Buffer.from(b).toString('base64');
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidy(phrase)), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  return { v: 1, rounds, salt: b64(salt), iv: b64(iv), data: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ v: 1, observations })))) };
}
async function main() {
  const from = 'private/personal.json'; if (!existsSync(from)) { console.error(`There is no ${from} yet. docs/PERSONAL_CONTENT.md has a template.`); process.exit(1); }
  const all = JSON.parse(readFileSync(from, 'utf8')).observations ?? [], ok = all.filter(o => o.approved === true), left = all.filter(o => o.approved !== true);
  for (const o of left) console.log(`Left out, not approved: ${o.slot}`); if (!ok.length) { console.error('Nothing is approved, so nothing was sealed.'); process.exit(1); }
  let phrase = process.env.EIB_PHRASE; if (!phrase) { const r = createInterface({ input: process.stdin, output: process.stdout }); phrase = await r.question('Phrase to seal it with: '); r.close(); }
  if (tidy(phrase).length < 16) { console.error('Too short. Anyone can download the sealed file and guess at it forever, so use a phrase of several words (16 letters or more).'); process.exit(1); }
  mkdirSync('public', { recursive: true }); writeFileSync('public/sealed.json', JSON.stringify(await seal(ok, phrase))); console.log(`Sealed ${ok.length}: ${ok.map(o => o.slot).join(', ')}. Capitals and punctuation in the phrase don’t matter.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
