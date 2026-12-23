// What each place asks of the graphics card in one frame: node qa/cost.mjs low|medium|high
import { open, memory, stand } from './lib.mjs';
const q = process.argv[2] ?? 'medium', s = await open({ q, w: 400, h: 225, save: memory(7) }), out = [];
await s.p.evaluate(() => { const g = window.game; g.engine.renderer.setAnimationLoop(null); g.engine.adapt = () => {}; g.started = true; });
const read = name => s.p.evaluate(name => { const g = window.game, i = g.engine.renderer.info; i.autoReset = false; i.reset(); const t = performance.now(); g.engine.render(0.016, g.time); return `${name.padEnd(12)} ${String(i.render.calls).padStart(4)} draws ${(i.render.triangles / 1e6).toFixed(2)}M triangles`; }, name);
for (const [pl, x, z, a, b, c] of [['arrival', 0, 16, 0, 3, 0], ['house', -7.6, 1.6, 0, 1.6, 0.5], ['garden', -7, 5, 0, 1.2, 0], ['observatory', -12, 1, 0, 4, 0], ['archive', 0, -9, 0, 3, 12], ['unseen', -12, 0, 4, 2.5, 1], ['elsewhere', 0, -6, 0, 3, 6], ['between', 4, -13, 0, 6, 0]]) { await stand(s.p, pl, x, z, a, b, c, 0); out.push(await read(pl)); }
await s.p.evaluate(() => { window.game.places[6].enter(); window.game.frame(0.05); }); out.push(await read('rooms')); console.log(q + '\n' + out.join('\n')); if (s.errors.length) console.log(s.errors.slice(0, 3)); await s.b.close();
