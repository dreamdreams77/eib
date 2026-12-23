// Every visit starts silent, and sound comes only when asked for. Measures what leaves the mixer.
import { open, memory } from './lib.mjs';
let bad = 0; const check = (n, ok, x = '') => { if (!ok) bad++; console.log(ok ? 'ok' : 'FAILED', n, x); };
for (const visit of ['first', 'returning']) {
  const s = await open({ w: 390, h: 844, mobile: true, q: 'low', save: visit === 'first' ? null : memory(4), extra: '&dry' }), { p } = s;
  await p.evaluate(() => { const o = AudioNode.prototype.connect; AudioNode.prototype.connect = function (t, ...a) { if (t === this.context.destination) { const n = this.context.createAnalyser(); n.fftSize = 32768; o.call(this, n); window.A = n; } return o.call(this, t, ...a); }; localStorage.setItem('x', 1); });
  const peak = () => p.evaluate(async () => { const b = new Float32Array(32768); let m = 0; window.game.score.understood(); for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 600)); window.A.getFloatTimeDomainData(b); for (const v of b) m = Math.max(m, Math.abs(v)); } return m; });
  await p.locator('#begin').tap(); await p.waitForTimeout(3500); let v = await peak(); check(visit + ': silent after stepping through', v < 1e-5, v); check(visit + ': says so', await p.evaluate(() => window.game.hud.queue.concat(document.getElementById('cap').textContent).some(t => /sound’s off/.test(t))));
  await p.locator('#speaker').tap(); await p.waitForTimeout(1500); v = await peak(); check(visit + ': speaker turns it on', v > 0.02, v.toFixed(3)); await p.locator('#speaker').tap(); await p.waitForTimeout(1500); v = await peak(); check(visit + ': and off again', v < 1e-4, v);
  await p.reload(); await p.waitForSelector('#go:not([hidden])', { timeout: 60000 }); check(visit + ': silent again next visit', await p.evaluate(() => !window.game.sound)); await p.locator('#hush').tap(); check(visit + ': can be turned on before going in', await p.evaluate(() => window.game.sound && document.querySelector('#hush span').textContent === 'Sound is on')); if (s.errors.length) check('no errors', false, s.errors[0]); await s.b.close();
}
process.exitCode = bad ? 1 : 0;
