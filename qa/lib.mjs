import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
export const URL0 = process.env.QA_URL ?? 'http://localhost:5199/';
export async function open({ w = 1000, h = 562, q = 'medium', mobile = false, save = null, scale = 1, extra = '' } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, hasTouch: mobile, isMobile: mobile }), p = await c.newPage(), errors = [];
  p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' || /THREE\.WebGL/.test(m.text())) errors.push(m.text().slice(0, 900)); });
  if (save) await p.addInitScript(s => { if (!localStorage.getItem('eib.memory')) localStorage.setItem('eib.memory', s); }, JSON.stringify(save));
  const t0 = Date.now(); await p.goto(`${URL0}?dev&q=${q}${extra}`); await p.waitForSelector('#go:not([hidden])', { timeout: 120000 }).catch(async e => { console.log('BOOT FAILED', await p.textContent('#load'), errors.join('\n')); await b.close(); throw e; });
  return { b, p, errors, boot: Date.now() - t0 };
}
export const begin = async p => { await p.evaluate(() => document.getElementById('begin').click()); };
/** Stand somewhere in a place's own coordinates, face a local point, and step the world forward. */
export const stand = (p, place, x, z, tx, ty, tz, steps = 12) => p.evaluate(([place, x, z, tx, ty, tz, steps]) => {
  const g = window.game, q = g.places.find(k => k.id === place), f = q.frame, W = (a, b) => ({ x: f.x + a * Math.cos(f.ry) + b * Math.sin(f.ry), z: f.z - a * Math.sin(f.ry) + b * Math.cos(f.ry) }), a = W(x, z), b = W(tx, tz);
  g.player.place(a.x, a.z, Math.atan2(-(b.x - a.x), -(b.z - a.z))); g.player.pitch = Math.atan2(ty - 1.62, Math.hypot(b.x - a.x, b.z - a.z)); for (let i = 0; i < steps; i++) g.frame(0.05);
}, [place, x, z, tx, ty, tz, steps]);
