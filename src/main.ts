import './ui/style.css';
import * as THREE from 'three';
import { Game } from './Game';
import { loadSettings } from './core/Settings';
import type { Tier } from './core/Engine';
import { setSurfaceSize, surface, surfaceNames } from './gfx/surfaces';
import { buildWorld } from './world/World';
import { findSealed, keepPack, openedPack, plainPack, unseal } from './content/personal';
import { openLetter } from './ui/Letter';

const $ = (id: string) => document.getElementById(id)!, q = new URLSearchParams(location.search), title = $('title'), load = $('load'); title.classList.add('dark');
const rest = () => new Promise<void>(r => setTimeout(r, 0));
async function boot() {
  const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) { load.textContent = 'This world needs WebGL 2, which this browser doesn’t offer.'; return; } probe.getExtension('WEBGL_lose_context')?.loseContext();
  const s = loadSettings(), tier = (q.get('q') as Tier | null) ?? s.tier, g = new Game($('world') as HTMLCanvasElement, s, tier); const say = async (t: string) => { load.textContent = t; await rest(); };
  const dry = q.has('dry'); if (dry) { setSurfaceSize(16); g.engine.render = () => { g.engine.camera.updateMatrixWorld(); }; } // for playing the world in tests without drawing it
  for (const n of surfaceNames) { surface(n); await rest(); } await say('Hanging the sky'); if (!dry) g.sky.prepare();
  const plain = await plainPack(), sealed = plain ? null : await findSealed(); if (sealed) await say('Looking for your name'); g.pack = plain ?? await openedPack(sealed, location.hash); if (location.hash.length > 1) history.replaceState(null, '', location.pathname + location.search);
  await buildWorld(g, say); await say('Opening the door');
  const at = g.r.m.at; if (at && g.walk.free(at.x, at.z)) g.player.place(at.x, at.z, at.yaw); else { const p = g.places[0].root.position; g.player.place(p.x, p.z + 16.4, 0); }
  g.engine.camera.updateMatrixWorld(); g.frame(0.016); if (!dry) g.engine.renderer.compile(g.engine.scene, g.engine.camera); title.classList.remove('dark'); load.textContent = '';
  const back = g.r.depth > 0 || Object.keys(g.r.m.things).length > 0; $('begin').textContent = back ? 'Go back in' : 'Step through'; $('go').hidden = false; $('fresh').hidden = !back; $('fresh').onclick = () => g.forget();
  $('begin').onclick = () => { g.score.start(); g.started = true; g.r.settle(); title.classList.add('off'); document.body.classList.add('in'); setTimeout(() => title.remove(), 1700); const first = back ? [] : ['There you are.', 'Take your time. Nothing here is in a hurry.']; if (!g.sound) first.push('The sound’s off, in case anyone’s asleep. The speaker at the top turns it on.'); if (first.length) setTimeout(() => g.hud.say(first), 2200); }; $('begin').focus();
  // Someone who was given a phrase can use it here, before stepping through.
  if (sealed && !g.pack) { const b = $('said'), f = $('phrase') as HTMLFormElement, i = f.querySelector('input')!, m = f.querySelector('p')!; b.hidden = false; b.onclick = () => { b.hidden = true; f.hidden = false; i.focus(); }; f.onsubmit = async e => { e.preventDefault(); m.textContent = 'Listening'; const p = await unseal(sealed, i.value); if (!p) { m.textContent = 'Not that. Try again, there’s no limit.'; return; } await keepPack(p, sealed, i.value); m.textContent = 'There you are. One moment.'; location.reload(); }; }
  const meet = $('meet'); if (g.gift('hammock') && g.r.has('here')) { meet.hidden = false; meet.textContent = g.gift('hammock')!.say.meet?.[g.r.has('between') ? 1 : 0] ?? g.gift('hammock')!.say.meet?.[0] ?? 'Meet at the willow'; meet.onclick = () => { g.player.place(0.4, -2.2, 0); $('begin').click(); }; }
  const between = g.places.find(p => p.id === 'between') as unknown as { onLetter: () => void }; between.onLetter = async () => openLetter(g, sealed);
  const clock = new THREE.Timer(); clock.connect(document); g.engine.renderer.setAnimationLoop(t => { clock.update(t); g.frame(clock.getDelta()); });
  if (q.has('dev') || import.meta.env.DEV) (window as unknown as { game: Game }).game = g; 
}
boot().catch(e => { console.error(e); load.textContent = 'Something went wrong while waking the world. Reloading usually helps.'; });
