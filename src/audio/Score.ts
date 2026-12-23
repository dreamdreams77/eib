// The score. Harmony comes from where you are on the ring, layers from what you've understood. All sound is synthesised.
import { PLACES, RING } from '../content/ring';
import { rng } from '../gfx/noise';

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
type Voice = { o: OscillatorNode[]; g: GainNode };
export class Score {
  private c: AudioContext | null = null; private out!: GainNode; private wet!: GainNode; private dry!: GainNode; private voices: Voice[] = []; private air!: { g: GainNode; f: BiquadFilterNode }; private drops!: GainNode;
  private next = 0; private beat = 0; private r = rng(11); private ring = 0; private depth = 0; private inside = 0; private place = -1; private vol = 0.8; private quiet = 1; heard: { t: number; m: number }[] = [];
  get running() { return !!this.c && this.c.state === 'running'; }
  start() {
    if (this.c) { void this.c.resume(); return; } let c: AudioContext; try { c = new AudioContext({ latencyHint: 'interactive' }); } catch { return; } this.c = c;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; const lim = c.createDynamicsCompressor(), trim = c.createGain(); lim.threshold.value = -5; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.15; trim.gain.value = 0.78; comp.connect(lim); lim.connect(trim); trim.connect(c.destination); this.out = c.createGain(); this.out.gain.value = 0; this.out.gain.linearRampToValueAtTime(this.vol, c.currentTime + 3); this.out.connect(comp);
    this.dry = c.createGain(); this.dry.connect(this.out); this.wet = c.createGain(); this.wet.gain.value = 0.55; const rv = c.createConvolver(), L = c.sampleRate * 3.4, ir = c.createBuffer(2, L, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += (Math.random() * 2 - 1 - lp) * (0.7 - t * 0.55); d[i] = lp * Math.pow(1 - t, 2.6); } } rv.buffer = ir; this.wet.connect(rv); rv.connect(this.out);
    RING.arrival.chord.forEach((m, i) => { const g = c.createGain(); g.gain.value = 0.034; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 780; const o = [0, 1, 2].map(k => { const x = c.createOscillator(); x.type = k === 1 ? 'sine' : 'triangle'; x.frequency.value = hz(m) * (k === 1 ? 0.5 : 1); x.detune.value = [-5, 0, 6][k] + i; x.connect(f); x.start(); return x; }); const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.07 + i * 0.031; lg.gain.value = 0.012; lfo.connect(lg).connect(g.gain); lfo.start(); f.connect(g); g.connect(this.dry); g.connect(this.wet); this.voices.push({ o, g }); });
    const n = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), nd = n.getChannelData(0); let b = 0; for (let i = 0; i < nd.length; i++) { b = b * 0.985 + (Math.random() * 2 - 1) * 0.12; nd[i] = b; } for (let i = 0; i < 4000; i++) nd[i] = nd[i] * (i / 4000) + nd[nd.length - 4000 + i] * (1 - i / 4000);
    const src = (freq: number, type: BiquadFilterType, q: number) => { const s = c.createBufferSource(); s.buffer = n; s.loop = true; const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(f).connect(g).connect(this.dry); s.start(); return { g, f }; }; this.air = src(420, 'lowpass', 0.4); this.drops = src(1500, 'bandpass', 0.7).g; this.next = c.currentTime + 0.4;
  }
  suspend(on: boolean) { if (!this.c) return; if (on) void this.c.suspend(); else void this.c.resume(); }
  volume(v: number) { this.vol = v; if (!this.c) return; const g = this.out.gain, t = this.c.currentTime, was = g.value; g.cancelScheduledValues(t); g.setValueAtTime(was, t); g.setTargetAtTime(v, t, v ? 0.5 : 0.04); }
  /** Make room for the player's own playing. */
  hush(v: number) { this.quiet = v; }
  /** ring 0..7, inside 0..1 toward the middle, depth = things understood, wetness of the place 0..1. */
  where(ring: number, inside: number, depth: number, night: number, wetAir: number) {
    this.ring = ring; this.inside = inside; this.depth = depth; const c = this.c; if (!c) return; const now = c.currentTime, i = Math.round(ring) % 7;
    if (i !== this.place) { this.place = i; RING[PLACES[i]].chord.forEach((m, k) => this.voices[k].o.forEach((o, q) => o.frequency.setTargetAtTime(hz(m) * (q === 1 ? 0.5 : 1), now, 0.55))); }
    this.voices.forEach(v => v.g.gain.setTargetAtTime((0.03 + depth * 0.0022) * this.quiet * (1 - inside * 0.35), now, 0.6)); this.air.g.gain.setTargetAtTime(0.14 * (1 - inside * 0.5), now, 0.8); this.air.f.frequency.setTargetAtTime(280 + 220 * Math.sin(now * 0.17) + night * 60, now, 0.7); this.drops.gain.setTargetAtTime(wetAir * 0.05, now, 0.8); this.compose(now);
  }
  private compose(now: number) {
    const eighth = 60 / 66 / 2; if (this.next < now - 0.5) this.next = now + 0.05;
    while (this.next < now + 0.25) {
      const t = this.next, b = this.beat++, ch = RING[PLACES[Math.round(this.ring) % 7]].chord, d = this.depth, r = this.r, q = this.quiet; this.next += eighth * (b % 2 ? 0.94 : 1.06); if (q < 0.05) continue; const v = q * 0.9;
      if (this.inside > 0.6) { if (b % 2 === 0) { const k = Math.floor(b / 2) % 7, n = [60, 64, 67, 71, 74, 77, 81][k]; this.pluck(n, 0.1 * v, t); if (k === 0) this.pluck(36, 0.13 * v, t, 3); } continue; }
      if (b % 16 === 0) this.pluck(ch[0] - 12 - (ch[0] > 54 ? 12 : 0), 0.1 * v, t, 3.2);
      if (r() < 0.16 + (b % 4 === 0 ? 0.3 : 0)) this.pluck(ch[(r() * 3) | 0] + 12, (0.045 + r() * 0.03) * v, t); 
      if (d >= 2 && b % 2 === 0) this.pluck(ch[[0, 1, 2, 1][(b / 2) % 4]], 0.035 * v, t, 1.4);
      if (d >= 3 && b % 8 === [3, 5, 6][Math.floor(b / 8) % 3]) this.bell(ch[(b >> 3) % 3] + 24, 0.02 * v, t);
      if (d >= 4 && b % 32 < 14 && [0, 3, 4, 8, 11, 12].includes(b % 16)) { const scale = [0, 2, 4, 5, 7, 9, 11], near = ch.map(x => x + 12), tgt = near[(Math.floor(b / 4) + 1) % 3], step = b % 4 === 0 ? 0 : r() > 0.5 ? 2 : -1; let m = tgt + step; while (!scale.includes(((m % 12) + 12) % 12)) m++; this.pluck(m, 0.06 * v, t, 2.2); }
      if (d >= 6 && b % 32 === 0) ch.forEach((m, i) => this.bell(m + 12, 0.014 * v, t + i * 0.11));
    }
  }
  pluck(m: number, g = 0.12, at?: number, len = 2) {
    const c = this.c; if (!c) return; const t = at ?? c.currentTime, f = hz(m), e = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(9000, f * 7), t); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), t + len * 0.6); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + 0.006); e.gain.exponentialRampToValueAtTime(g * 0.32, t + 0.28); e.gain.exponentialRampToValueAtTime(0.0001, t + len);
    for (const [k, a] of [[1, 1], [2.003, 0.36], [3.01, 0.16], [4.03, 0.07]]) { const o = c.createOscillator(), h = c.createGain(); o.frequency.value = f * k; h.gain.value = a; o.connect(h).connect(lp); o.start(t); o.stop(t + len + 0.05); } lp.connect(e); e.connect(this.dry); e.connect(this.wet); this.heard.push({ t, m }); if (this.heard.length > 200) this.heard.shift();
  }
  bell(m: number, g = 0.06, at?: number, len = 3.6) { const c = this.c; if (!c) return; const t = at ?? c.currentTime, f = hz(m), e = c.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + 0.004); e.gain.exponentialRampToValueAtTime(0.0001, t + len); const o = c.createOscillator(), mo = c.createOscillator(), mg = c.createGain(); o.frequency.value = f; mo.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.4, t); mg.gain.exponentialRampToValueAtTime(f * 0.05, t + 0.7); mo.connect(mg).connect(o.frequency); o.connect(e); e.connect(this.dry); e.connect(this.wet); o.start(t); mo.start(t); o.stop(t + len); mo.stop(t + len); }
  private noise(f: number, to: number, g: number, len: number, type: BiquadFilterType = 'bandpass', q = 1) { const c = this.c; if (!c) return; const t = c.currentTime, n = Math.ceil(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; const fl = c.createBiquadFilter(); fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(to, t + len); const e = c.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + len * 0.12); e.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(fl).connect(e); e.connect(this.dry); e.connect(this.wet); s.start(t); }
  get now() { return this.c?.currentTime ?? 0; }
  /** Drums and bass for the decks. All synthesised, like everything else here. */
  kick(at: number, g = 0.4) { const c = this.c; if (!c) return; const o = c.createOscillator(), e = c.createGain(); o.frequency.setValueAtTime(150, at); o.frequency.exponentialRampToValueAtTime(44, at + 0.11); e.gain.setValueAtTime(g, at); e.gain.exponentialRampToValueAtTime(0.0001, at + 0.32); o.connect(e).connect(this.dry); o.start(at); o.stop(at + 0.34); }
  hat(at: number, g = 0.05, open = false) { const c = this.c; if (!c) return; const n = Math.ceil(c.sampleRate * 0.2); if (!this.hiss) { this.hiss = c.createBuffer(1, n, c.sampleRate); const d = this.hiss.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(), f = c.createBiquadFilter(), e = c.createGain(); s.buffer = this.hiss; f.type = 'highpass'; f.frequency.value = 7600; e.gain.setValueAtTime(g, at); e.gain.exponentialRampToValueAtTime(0.0001, at + (open ? 0.17 : 0.045)); s.connect(f).connect(e).connect(this.dry); s.start(at); } private hiss: AudioBuffer | null = null;
  bass(m: number, at: number, len: number, g = 0.15) { const c = this.c; if (!c) return; const o = c.createOscillator(), f = c.createBiquadFilter(), e = c.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(m); f.type = 'lowpass'; f.Q.value = 5; f.frequency.setValueAtTime(900, at); f.frequency.exponentialRampToValueAtTime(170, at + len); e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(g, at + 0.01); e.gain.setValueAtTime(g, at + len * 0.7); e.gain.linearRampToValueAtTime(0, at + len); o.connect(f).connect(e).connect(this.dry); o.start(at); o.stop(at + len + 0.02); }
  /** Far too much organ, for moments that deserve it. */
  organ(notes: number[], at: number, len: number, g = 0.05) { const c = this.c; if (!c) return; const e = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2100; e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(g, at + 0.03); e.gain.setValueAtTime(g, at + len); e.gain.exponentialRampToValueAtTime(0.0001, at + len + 0.5); lp.connect(e); e.connect(this.dry); e.connect(this.wet); for (const m of notes) for (const [k, a] of [[1, 1], [2, 0.5], [4, 0.22]]) { const o = c.createOscillator(), h = c.createGain(); o.type = k === 1 ? 'triangle' : 'square'; o.frequency.value = hz(m) * k; o.detune.value = k * 3 - 6; h.gain.value = k === 1 ? a : a * 0.25; o.connect(h).connect(lp); o.start(at); o.stop(at + len + 0.6); } }
  tick() { this.noise(3200, 1500, 0.035, 0.03); }
  boom(i: number) { this.noise(520, 90, 0.11, 0.9, 'lowpass', 0.6); this.bell([72, 76, 79, 84, 81][i % 5], 0.035, this.now + 0.05, 3); }
  cricket() { const t = this.now; for (let i = 0; i < 6; i++) this.chirrup(4300, t + i * 0.055, 0.03, 0.007); }
  frog() { const t = this.now; for (let i = 0; i < 2; i++) this.bass(38 + i * 2, t + i * 0.2, 0.15, 0.035); }
  private chirrup(f: number, at: number, len: number, g: number) { const c = this.c; if (!c) return; const o = c.createOscillator(), e = c.createGain(); o.frequency.value = f; e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(g, at + len * 0.3); e.gain.linearRampToValueAtTime(0, at + len); o.connect(e); e.connect(this.dry); e.connect(this.wet); o.start(at); o.stop(at + len + 0.01); }
  /** Play a real recording. Gives back how loud it is right now, and a way to stop it. */
  async voice(data: string, done: () => void) {
    const c = this.c; if (!c) return null; let b: AudioBuffer; try { b = await c.decodeAudioData(Uint8Array.from(atob(data), x => x.charCodeAt(0)).buffer); } catch { return null; }
    const s = c.createBufferSource(), a = c.createAnalyser(), e = c.createGain(), wet = c.createGain(), v = new Float32Array(1024); a.fftSize = 1024; s.buffer = b; e.gain.value = 0.95; wet.gain.value = 0.22; s.connect(e); e.connect(a); e.connect(this.out); e.connect(wet).connect(this.wet); s.onended = done; s.start();
    return { seconds: b.duration, level: () => { a.getFloatTimeDomainData(v); let q = 0; for (const x of v) q += x * x; return Math.min(1, Math.sqrt(q / v.length) * 5); }, stop: () => { e.gain.setTargetAtTime(0, c.currentTime, 0.15); s.stop(c.currentTime + 0.6); } };
  }
  private here() { return RING[PLACES[Math.round(this.ring) % 7]].chord; }
  step(kind: 'stone' | 'wood' | 'grass' | 'water') { const k = { stone: [900, 260, 0.05, 0.08], wood: [420, 140, 0.09, 0.09], grass: [2600, 900, 0.022, 0.13], water: [1300, 420, 0.05, 0.22] }[kind]; this.noise(k[0] * (0.85 + Math.random() * 0.3), k[1], k[2], k[3]); }
  notice() { this.bell(this.here()[2] + 12, 0.022, undefined, 2); }
  turn() { this.noise(700, 240, 0.09, 0.45, 'bandpass', 5); }
  click() { this.noise(2400, 900, 0.09, 0.05); this.pluck(this.here()[0] + 12, 0.05, undefined, 0.6); }
  no() { const h = this.here(); this.pluck(h[1], 0.05, undefined, 0.7); }
  right() { const h = this.here(), t = this.c?.currentTime ?? 0; h.forEach((m, i) => this.pluck(m + 12, 0.09, t + i * 0.09)); }
  bubble() { const h = this.here(), t = this.c?.currentTime ?? 0; [0, 1, 2, 0].forEach((k, i) => this.bell(h[k] + (i === 3 ? 24 : 12), 0.05, t + i * 0.13)); }
  bloom() { this.noise(300, 3400, 0.05, 3.5, 'bandpass', 1.5); }
  understood() { const h = this.here(), t = this.c?.currentTime ?? 0; this.pluck(h[0] - 12, 0.2, t, 4.5); h.forEach((m, i) => { this.pluck(m, 0.12, t + 0.05 + i * 0.05, 4); this.bell(m + 12, 0.05, t + 0.3 + i * 0.22, 5); }); this.noise(500, 5000, 0.035, 4); }
}
