// Puts each gift in its place, if the pack holds words for it.
import type { Game } from '../../Game';
import type { GiftId, GiftWords } from '../../content/personal';
import type { PlaceId } from '../../content/ring';
import type { Gift } from './Gift';
import { Decks, Singing } from './Decks';
import { Dice } from './Dice';
import { Duel } from './Duel';
import { Footsteps } from './Footsteps';
import { Rice } from './Rice';
import { Teddies } from './Teddies';
import { Clock, Hammock } from './Willow';
import { Windows } from './Windows';
import { Workbench } from './Workbench';
const WHERE: Record<GiftId, [new (g: Game, w: GiftWords, id: PlaceId | 'between', i: number) => Gift, PlaceId | 'between', number]> = { teddies: [Teddies, 'arrival', 0], rice: [Rice, 'house', 1], decks: [Decks, 'garden', 2], singing: [Singing, 'garden', 2], windows: [Windows, 'observatory', 3], dice: [Dice, 'archive', 4], duel: [Duel, 'archive', 4], footsteps: [Footsteps, 'unseen', 5], workbench: [Workbench, 'elsewhere', 6], hammock: [Hammock, 'between', -1], clock: [Clock, 'between', -1] };
export function buildGifts(g: Game) { for (const w of g.pack?.gifts ?? []) { const [Make, id, i] = WHERE[w.gift], p = new Make(g, w, id, i); p.build(); g.places.push(p); } }
