// The ring: seven places, seven triads, each neighbour one note apart. MIDI numbers.
export const PLACES = ['arrival', 'house', 'garden', 'observatory', 'archive', 'unseen', 'elsewhere'] as const;
export type PlaceId = (typeof PLACES)[number];

export interface RingInfo { name: string; chord: [number, number, number]; color: string }
export const RING: Record<PlaceId, RingInfo> = {
  arrival: { name: 'The Arrival', chord: [55, 60, 64], color: '#ffc27a' },
  house: { name: 'The Curiosity House', chord: [55, 59, 64], color: '#ff9a5c' },
  garden: { name: 'The Sound Garden', chord: [55, 59, 62], color: '#7fe3d4' },
  observatory: { name: 'The Observatory', chord: [53, 59, 62], color: '#8fb8ff' },
  archive: { name: 'The Archive of Little Things', chord: [53, 57, 62], color: '#5fd0e6' },
  unseen: { name: 'The Unseen Garden', chord: [53, 57, 60], color: '#ff9fd0' },
  elsewhere: { name: 'The Somewhere Else', chord: [52, 57, 60], color: '#a6e88a' },
};

const TRIADS: number[][] = [[0, 4, 7], [4, 7, 11], [2, 7, 11], [2, 5, 11], [2, 5, 9], [0, 5, 9], [0, 4, 9]];
/** Which place's chord these three notes make, or -1. Octaves and order don't matter. */
export function chordIndex(notes: number[]): number {
  const pcs = [...new Set(notes.map(n => ((n % 12) + 12) % 12))].sort((a, b) => a - b);
  return pcs.length === 3 ? TRIADS.findIndex(t => t.every((p, i) => p === pcs[i])) : -1;
}
