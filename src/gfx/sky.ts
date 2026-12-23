// The sky turns through a day as you walk the ring. One palette per place, blended by where you stand.
import * as THREE from 'three';
import { PLACES, type PlaceId } from '../content/ring';
import { noiseTexture } from './surfaces';
import { shared } from './materials';

interface Hour { top: string; mid: string; low: string; sun: string; power: number; /** degrees: round from the inward direction, and up */ dir: [number, number]; amb: string; ambP: number; fog: number; stars: number; cloud: string; shade: string; env: number; exposure: number }
const HOURS: Record<PlaceId | 'between', Hour> = {
  arrival: { top: '#2f5f9e', mid: '#e8a06a', low: '#ffcf8a', sun: '#ffb469', power: 5.2, dir: [-34, 15], amb: '#a9b4d8', ambP: 0.75, fog: 0.0042, stars: 0.05, cloud: '#ffd9a8', shade: '#8f6f92', env: 0.75, exposure: 1 },
  house: { top: '#141b45', mid: '#5b4384', low: '#e07a55', sun: '#ff9468', power: 1.5, dir: [-58, 9], amb: '#7d7ab8', ambP: 0.55, fog: 0.005, stars: 0.4, cloud: '#c98a94', shade: '#2f2a58', env: 0.45, exposure: 1.1 },
  garden: { top: '#041022', mid: '#0d3b4c', low: '#1d6b6c', sun: '#9fdcff', power: 1.5, dir: [20, 48], amb: '#4f97a8', ambP: 0.62, fog: 0.013, stars: 0.9, cloud: '#2f7480', shade: '#0b2432', env: 0.5, exposure: 1.15 },
  observatory: { top: '#02030f', mid: '#0c1440', low: '#27306e', sun: '#a9c2ff', power: 1.3, dir: [70, 55], amb: '#5a68b0', ambP: 0.5, fog: 0.004, stars: 1.3, cloud: '#39437e', shade: '#0a0e2c', env: 0.5, exposure: 1.15 },
  archive: { top: '#0a1c3a', mid: '#27577e', low: '#7fb3bd', sun: '#c4e6ff', power: 2.2, dir: [28, 58], amb: '#6fa2c4', ambP: 0.6, fog: 0.0085, stars: 0.3, cloud: '#86b2c2', shade: '#24405e', env: 0.6, exposure: 1.1 },
  unseen: { top: '#3f7fd0', mid: '#a9cbea', low: '#ffe3cf', sun: '#fff0cf', power: 4.6, dir: [42, 40], amb: '#c0cdf0', ambP: 0.95, fog: 0.0042, stars: 0, cloud: '#ffffff', shade: '#a3a9d6', env: 0.85, exposure: 0.92 },
  elsewhere: { top: '#17303c', mid: '#4d7f74', low: '#c2d79a', sun: '#e9ffd0', power: 2.2, dir: [-80, 26], amb: '#86b3a4', ambP: 0.7, fog: 0.008, stars: 0.35, cloud: '#aecbaa', shade: '#33564f', env: 0.65, exposure: 1.05 },
  between: { top: '#1a2350', mid: '#8b82a6', low: '#f0cda6', sun: '#ffe0b4', power: 3, dir: [180, 24], amb: '#b3b2d4', ambP: 0.9, fog: 0.007, stars: 0.9, cloud: '#e9cdb8', shade: '#77709a', env: 0.8, exposure: 1.02 },
};
/** The hour that can be called down over the willow. */
const NIGHT: Hour = { top: '#050a26', mid: '#1c2a63', low: '#5a5f9e', sun: '#cddcff', power: 1.7, dir: [6, 34], amb: '#7f8cc8', ambP: 0.62, fog: 0.006, stars: 1.5, cloud: '#5d6aa8', shade: '#161c46', env: 0.5, exposure: 1.18 };
const COLORS = ['top', 'mid', 'low', 'sun', 'amb', 'cloud', 'shade'] as const, NUMS = ['power', 'ambP', 'fog', 'stars', 'env', 'exposure'] as const;
type Mixed = Record<(typeof COLORS)[number], THREE.Color> & Record<(typeof NUMS)[number], number> & { dir: THREE.Vector3 };
const parsed = Object.fromEntries(Object.entries({ ...HOURS, night: NIGHT }).map(([k, h], i) => {
  const th = k === 'between' || k === 'night' ? 0 : (i / 7) * Math.PI * 2, az = th + (h.dir[0] * Math.PI) / 180, el = (h.dir[1] * Math.PI) / 180;
  // Azimuth is measured from the direction that looks inward across the ring.
  return [k, { ...h, ...Object.fromEntries(COLORS.map(c => [c, new THREE.Color(h[c])])), dir: new THREE.Vector3(-Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)) }];
})) as unknown as Record<PlaceId | 'between' | 'night', Mixed>;

const CLOUD_FN = `
  float fb(vec2 p){ return texture2D(uNoise, p).r * .6 + texture2D(uNoise, p * 2.3 + .37).g * .28 + texture2D(uNoise, p * 5.1).b * .12; }`;

export class Sky {
  readonly dome: THREE.Mesh; readonly sea: THREE.Mesh; readonly sun = new THREE.DirectionalLight(0xffffff, 3); readonly hemi = new THREE.HemisphereLight(0xffffff, 0x554433, 1);
  readonly now: Mixed; readonly fog = new THREE.FogExp2(0x000000, 0.004);
  /** Replaces the weather, indoors where there is none. */ mist: { color: THREE.Color; density: number } | null = null; private u; private envs = new Map<string, THREE.Texture>(); private pm: THREE.PMREMGenerator; private envScene = new THREE.Scene(); private shown = '';
  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene, shadow: number) {
    const a = parsed.arrival; this.now = { ...a, dir: a.dir.clone() } as Mixed; for (const c of COLORS) this.now[c] = a[c].clone();
    const U = (this.u = { uTop: { value: this.now.top }, uMid: { value: this.now.mid }, uLow: { value: this.now.low }, uSun: { value: this.now.sun }, uDir: { value: this.now.dir }, uStars: { value: 0 }, uCloud: { value: this.now.cloud }, uShade: { value: this.now.shade }, uNoise: { value: noiseTexture() }, uTime: shared.uTime, uPow: { value: 1 } });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 24), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 uTop, uMid, uLow, uSun, uDir, uCloud, uShade; uniform float uStars, uTime, uPow; uniform sampler2D uNoise; ${CLOUD_FN}
        float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float stars(vec3 d, float n, float th){ vec3 p = d * n, i = floor(p), f = fract(p) - .5; float r = h(i); if (r < th) return 0.; vec3 o = (vec3(h(i + 1.), h(i + 2.), h(i + 3.)) - .5) * .5; float tw = .65 + .35 * sin(uTime * (1. + r * 40. - 36.) + r * 400.); return smoothstep(.17, 0., length(f - o)) * tw * (r - th) / (1. - th); }
        void main(){ vec3 d = normalize(vD); float y = d.y;
          vec3 c = mix(uLow, uMid, smoothstep(-.02, .2, y)); c = mix(c, uTop, smoothstep(.1, .62, y));
          float s = max(0., dot(d, uDir)); 
          float band = exp(-pow(dot(d, normalize(vec3(.55, .5, -.62))) * 3.2, 2.)); vec2 mv = d.xz / (1.3 + abs(d.y)); float neb = fb(mv * .9) * band;
          if (uStars > .01) { vec3 st = vec3(stars(d, 95., .955) * 1.6 + stars(d, 190., .93 - neb * .16) * .8); st *= mix(vec3(1.), vec3(.75, .85, 1.3), h(floor(d * 95.) + 9.)); c += (st + vec3(.34, .24, .55) * pow(neb, 2.2) * 1.5) * uStars * smoothstep(-.02, .25, y); }
          c += uSun * (pow(s, 6.) * .16 + pow(s, 48.) * .4 + pow(s, 900.) * 5. * min(1., uPow)) * min(1., uPow * .6);
          if (y > .01) { vec2 p = d.xz / (y + .16) * .055 + uTime * .0006; float k = fb(p), k2 = fb(p + uDir.xz * .012); float a = smoothstep(.5, .72, k) * smoothstep(.01, .18, y) * (1. - smoothstep(.55, 1., y) * .6); vec3 cc = mix(uShade, uCloud, clamp(.55 + (k - k2) * 7. , 0., 1.)); cc += uSun * pow(s, 10.) * .5 * min(1., uPow * .4); c = mix(c, cc, a * .82); }
          gl_FragColor = vec4(c, 1.); }` }));
    this.dome.frustumCulled = false; this.dome.renderOrder = -10;
    // The sea of cloud the islands stand in.
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(410, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
      vertexShader: 'varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vP; uniform vec3 uTop, uMid, uLow, uSun, uDir, uCloud, uShade; uniform float uTime; uniform sampler2D uNoise; ${CLOUD_FN}
        void main(){ vec2 p = vP.xz * .0042 + vec2(uTime * .0009, uTime * .0004); vec2 w = vec2(fb(p * .6), fb(p * .6 + .5)) * .22; float a = fb(p + w), b = fb(p + w + normalize(uDir.xz + .001) * .014);
          float lit = clamp(.5 + (a - b) * 6.5 + (a - .5) * 1.1, 0., 1.); vec3 c = mix(uShade, uCloud, lit); vec3 v = normalize(vP - cameraPosition); float s = max(0., dot(v, normalize(vec3(uDir.x, -.12, uDir.z)))); c += uSun * pow(s, 8.) * .55 * lit;
          float dist = length(vP - cameraPosition); c = mix(c, uLow, smoothstep(60., 330., dist)); float al = mix(smoothstep(.25, .5, a), 1., smoothstep(30., 120., dist));
          gl_FragColor = vec4(c, al * .97); }` }));
    this.sea.position.y = -15; this.sea.renderOrder = -9;
    this.pm = new THREE.PMREMGenerator(renderer); this.sun.castShadow = shadow > 0; this.sun.shadow.mapSize.set(shadow || 512, shadow || 512);
    const cam = this.sun.shadow.camera; cam.left = cam.bottom = -27; cam.right = cam.top = 27; cam.near = 1; cam.far = 130; this.sun.shadow.bias = -0.0012; this.sun.shadow.normalBias = 0.11; this.sun.shadow.radius = 3;
    scene.add(this.dome, this.sea, this.sun, this.sun.target, this.hemi); scene.fog = this.fog;
  }
  private setTo(a: Mixed, b: Mixed, t: number) {
    const n = this.now; for (const c of COLORS) n[c].lerpColors(a[c], b[c], t); for (const k of NUMS) n[k] = a[k] + (b[k] - a[k]) * t; n.dir.lerpVectors(a.dir, b.dir, t).normalize(); if (n.dir.y < 0.1) { n.dir.y = 0.1; n.dir.normalize(); }
    this.u.uStars.value = n.stars; this.u.uPow.value = n.power / 4;
  }
  private envFor(k: PlaceId | 'between') {
    let e = this.envs.get(k); if (e) return e; this.setTo(parsed[k], parsed[k], 0); const p = this.dome.parent!; this.envScene.add(this.dome); const ground = this.sea.position.y; this.sea.position.y = -40; this.envScene.add(this.sea);
    const at = this.dome.position.clone(); this.dome.position.set(0, 0, 0); e = this.pm.fromScene(this.envScene, 0.02, 0.5, 500).texture; this.dome.position.copy(at); this.sea.position.y = ground; p.add(this.dome, this.sea); this.envs.set(k, e); return e;
  }
  /** Build every reflection up front so walking never hitches. */
  prepare() { for (const p of [...PLACES, 'between'] as const) this.envFor(p); }
  /** Blend by position on the ring; `inside` 0..1 is how far toward the middle. */
  update(at: THREE.Vector3, ring: number, inside: number, night = 0) {
    // Hold each place's hour across its island and turn on the bridges.
    const i = Math.floor(ring), f = ring - i, t = Math.min(1, Math.max(0, (f - 0.26) / 0.48)), e = t * t * (3 - 2 * t), a = PLACES[((i % 7) + 7) % 7], b = PLACES[(((i + 1) % 7) + 7) % 7];
    this.setTo(parsed[a], parsed[b], e); const toward = (k: 'between' | 'night', x: number) => { if (x <= 0) return; const m = { ...this.now, dir: this.now.dir.clone() } as Mixed; for (const c of COLORS) m[c] = this.now[c].clone(); this.setTo(m, parsed[k], x); }; toward('between', inside); toward('night', night);
    const n = this.now, key = inside > 0.5 ? 'between' : e > 0.5 ? b : a; if (key !== this.shown) { this.scene.environment = this.envs.get(key) ?? this.envFor(key); this.shown = key; }
    this.scene.environmentIntensity = n.env; this.sun.color.copy(n.sun); this.sun.intensity = n.power; this.hemi.color.copy(n.amb); this.hemi.groundColor.copy(n.shade).lerp(n.low, 0.35); this.hemi.intensity = n.ambP;
    this.fog.color.copy(n.low).lerp(n.mid, 0.45); this.fog.density = n.fog; if (this.mist) { this.fog.color.copy(this.mist.color); this.fog.density = this.mist.density; } this.dome.position.copy(at); this.sea.position.x = at.x; this.sea.position.z = at.z;
    // Snap the shadow camera to its texels so edges don't crawl while walking.
    const q = 54 / this.sun.shadow.mapSize.x; this.sun.target.position.set(Math.round(at.x / q) * q, 0, Math.round(at.z / q) * q); this.sun.position.copy(this.sun.target.position).addScaledVector(n.dir, 60);
    shared.uSunDir.value.copy(n.dir); shared.uSunCol.value.copy(n.sun).multiplyScalar(Math.min(1.6, n.power / 3)); this.renderer.toneMappingExposure = n.exposure;
  }
}
