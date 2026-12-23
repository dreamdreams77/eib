// The ways in: a wrong phrase, the right one, coming back later, and going straight to the willow.
import { open, memory } from './lib.mjs';
const phrase = process.env.EIB_PHRASE, s = await open({ w: 390, h: 844, q: 'low', save: memory(8), extra: '&dry' }), { p } = s; const ready = () => p.waitForSelector('#go:not([hidden])', { timeout: 60000 }), out = [];
const check = (n, ok) => { out.push(ok); console.log(ok ? 'ok' : 'FAILED', n); };
check('nothing personal before the phrase', await p.evaluate(() => window.game.pack === null && !window.game.things.some(t => t.id.startsWith('gift.'))));
await p.click('#said'); await p.fill('#phrase input', 'not this one at all'); await p.click('#phrase button'); await p.waitForFunction(() => /Not that/.test(document.querySelector('#phrase p').textContent)); check('a wrong phrase is refused kindly', true);
await p.fill('#phrase input', phrase.toUpperCase() + '!'); await Promise.all([p.waitForEvent('load'), p.click('#phrase button')]); await ready(); check('the right one opens it, however it is typed', await p.evaluate(() => window.game.pack?.gifts.length > 0));
check('no phrase asked for again', await p.locator('#said').isHidden()); await p.reload(); await ready(); check('still open after coming back', await p.evaluate(() => window.game.pack?.gifts.length > 0));
await p.click('#meet'); await p.waitForTimeout(400); check('straight to the willow', await p.evaluate(() => { const P = window.game.player.pos; return window.game.started && Math.hypot(P.x, P.z) < 6 && window.game.walk.free(P.x, P.z); }));
if (s.errors.length) { console.log(s.errors.slice(0, 3)); out.push(false); } process.exitCode = out.every(Boolean) ? 0 : 1; await s.b.close();
