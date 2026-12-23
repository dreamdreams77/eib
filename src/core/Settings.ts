import type { Tier } from './Engine';
export interface Settings { volume: number; text: number; pace: number; look: number; invert: boolean; calm: boolean; tier: Tier | 'auto' }
const KEY = 'eib.settings', base = (): Settings => ({ volume: 0.8, text: 1, pace: 1, look: 1, invert: false, calm: matchMedia('(prefers-reduced-motion: reduce)').matches, tier: 'auto' });
export function loadSettings(): Settings { const b = base(); try { const o = JSON.parse(localStorage.getItem(KEY) ?? '{}'); for (const k of Object.keys(b) as (keyof Settings)[]) if (typeof o[k] === typeof b[k]) (b as unknown as Record<string, unknown>)[k] = o[k]; } catch { /* a broken setting is not worth stopping for */ } return b; }
export function saveSettings(s: Settings) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } }
