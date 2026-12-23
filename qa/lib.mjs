import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
export const URL0 = process.env.QA_URL ?? 'http://localhost:5199/';
export async function open({ w = 1000, h = 562, q = 'medium', mobile = false, save = null, scale = 1, extra = '' } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, hasTouch: mobile, isMobile: mobile }), p = await c.newPage(), errors = [];
  p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' || /THREE\.WebGL/.test(m.text())) errors.push(m.text().slice(0, 900)); });
  if (save) await p.addInitScript(s => { if (!localStorage.getItem('eib.memory')) localStorage.setItem('eib.memory', s); }, JSON.stringify(save));
  const t0 = Date.now(); await p.goto(`${URL0}?dev&q=${q}${extra}${process.env.EIB_PHRASE && !extra.includes("#") && process.env.PACK ? "#" + encodeURIComponent(process.env.EIB_PHRASE) : ""}`); await p.waitForSelector('#go:not([hidden])', { timeout: 120000 }).catch(async e => { console.log('BOOT FAILED', await p.textContent('#load'), errors.join('\n')); await b.close(); throw e; });
  return { b, p, errors, boot: Date.now() - t0 };
}
export const begin = async p => { await p.evaluate(() => document.getElementById('begin').click()); };
/** Stand somewhere in a place's own coordinates, face a local point, and step the world forward. */
export const stand = (p, place, x, z, tx, ty, tz, steps = 2) => p.evaluate(([place, x, z, tx, ty, tz, steps]) => {
  const g = window.game, q = g.places.find(k => k.id === place), f = q.frame, W = (a, b) => ({ x: f.x + a * Math.cos(f.ry) + b * Math.sin(f.ry), z: f.z - a * Math.sin(f.ry) + b * Math.cos(f.ry) }), a = W(x, z), b = W(tx, tz);
  g.player.place(a.x, a.z, Math.atan2(-(b.x - a.x), -(b.z - a.z))); g.player.pitch = Math.atan2(ty - 1.62, Math.hypot(b.x - a.x, b.z - a.z)); const e = g.engine, r = e.render; e.render = () => e.camera.updateMatrixWorld(); for (let i = 0; i < 60; i++) g.frame(0.05); e.render = r; for (let i = 0; i < steps; i++) g.frame(0.05);
}, [place, x, z, tx, ty, tz, steps]);

const U = ['expected', 'listening', 'onething', 'standing', 'kept', 'away', 'here', 'between'], B = ['house', 'tune', 'lights', 'key', 'seed', 'picture'], G = { mirrors: ['m1', 'm2'], room: ['fire', 'clock', 'painting'], chords: ['0', '1', '2', '3', '4', '5', '6'], alignments: ['house', 'willow', 'key'], marks: ['can', 'spool', 'fork', 'cloth', 'tag'], shy: ['0', '1', '2', '3', '4'], rooms: ['0', '1', '2', '3'], notes: ['0', '1', '2', '3', '4', '5', '6'] };
/** The memory of someone who has understood the first n things. */
export const memory = n => ({ v: 1, things: {}, bubbles: n >= 2 && n < 7 ? [B[n - 1]] : [], spent: n ? B.slice(0, n === 1 ? 1 : n >= 7 ? 6 : n - 1) : [], understood: U.slice(0, n), steps: Object.fromEntries(Object.entries(G).slice(0, n)), told: [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'place:' + i), dials: {}, at: null, hints: {} });
