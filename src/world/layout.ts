import { PLACES } from '../content/ring';
export const RING_R = 88, ISLAND_R = 21, CENTRE_R = 15;
export const placeAngle = (i: number) => (i / PLACES.length) * Math.PI * 2;
/** Position on the ring as a place index with a fraction, 0..7. */
export const ringAt = (x: number, z: number) => { const a = Math.atan2(x, z) / (Math.PI * 2); return ((a + 1) % 1) * PLACES.length; };
