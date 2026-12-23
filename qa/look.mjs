// Look at places: node qa/look.mjs out [quality] [understood count] place:x,z>tx,ty,tz ...
import { mkdirSync } from 'node:fs';
import { open, stand, memory } from './lib.mjs';
const [out, q = 'medium', depth = '0', ...views] = process.argv.slice(2);
mkdirSync('qa/shots', { recursive: true }); const s = await open({ q, save: memory(+depth), scale: +(process.env.SCALE ?? 1), ...(process.env.PHONE ? { w: 390, h: 844, mobile: true } : {}) });
await s.p.evaluate(() => { window.game.engine.renderer.setAnimationLoop(null); window.game.engine.adapt = () => {}; document.getElementById('title').remove(); document.body.classList.add('in'); window.game.started = true; });
if (process.env.EVAL) await s.p.evaluate(process.env.EVAL);
for (const [i, v] of views.entries()) { const pl = v.slice(0, v.indexOf(':')), r = v.slice(pl.length + 1), [a, b] = r.split('>'); if (pl === 'eval') { await s.p.evaluate(r); await s.p.screenshot({ path: `qa/shots/${out}${i}.png` }); continue; } await stand(s.p, pl, ...a.split(',').map(Number), ...b.split(",").map(Number), 2); await s.p.screenshot({ path: `qa/shots/${out}${i}.png` }); }
console.log('boot', s.boot, JSON.stringify(await s.p.evaluate(() => { const i = window.game.engine.renderer.info; return { calls: i.render.calls, tris: i.render.triangles, geo: i.memory.geometries, tex: i.memory.textures }; }))); if (s.errors.length) console.log('ERRORS', [...new Set(s.errors)].slice(0, 6).join('\n---\n')); await s.b.close();
