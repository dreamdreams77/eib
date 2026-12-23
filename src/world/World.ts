import type { Game } from '../Game';
import { buildBridges } from './Bridges';
import { Arrival } from './places/Arrival';
import { House } from './places/House';
import { SoundGarden } from './places/SoundGarden';
import { Observatory } from './places/Observatory';
import { Archive } from './places/Archive';
import { Unseen } from './places/Unseen';
import { Elsewhere } from './places/Elsewhere';
import { Between } from './places/Between';
import { buildGifts } from './gifts';
import type { Place } from './Place';
export async function buildWorld(g: Game, say: (t: string) => Promise<void>) {
  const make: [string, () => Place][] = [['Opening the glasshouse', () => new Arrival(g, 'arrival', 0)], ['Polishing the glass case', () => new House(g, 'house', 1)], ['Tuning the stones', () => new SoundGarden(g, 'garden', 2)], ['Hanging the glass', () => new Observatory(g, 'observatory', 3)], ['Letting the water in', () => new Archive(g, 'archive', 4)], ['Looking the other way', () => new Unseen(g, 'unseen', 5)], ['Hanging mirrors opposite mirrors', () => new Elsewhere(g, 'elsewhere', 6)], ['Leaving the middle empty, for now', () => new Between(g)]];
  for (const [t, f] of make) { await say(t); const p = f(); p.build(); g.places.push(p); } await say('Rolling up the bridges'); buildBridges(g);
  if (g.pack?.gifts.length) { await say('Setting out a few small things'); buildGifts(g); }
}
