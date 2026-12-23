// Renderer, quality tiers, and the finishing passes.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { damp } from './../gfx/noise';

export type Tier = 'low' | 'medium' | 'high';
export interface Quality { tier: Tier; ratio: number; shadow: number; msaa: number; leaves: number; mirror: boolean; texture: number; lamps: number; bloom: boolean }
export const TIERS: Record<Tier, Quality> = {
  low: { tier: 'low', ratio: 1, shadow: 1024, msaa: 0, leaves: 0.5, mirror: false, texture: 256, lamps: 3, bloom: true },
  medium: { tier: 'medium', ratio: 1.5, shadow: 1536, msaa: 4, leaves: 0.75, mirror: true, texture: 512, lamps: 4, bloom: true },
  high: { tier: 'high', ratio: 2, shadow: 2560, msaa: 4, leaves: 1, mirror: true, texture: 512, lamps: 6, bloom: true },
};
export function guessTier(gl: WebGLRenderingContext | WebGL2RenderingContext): Tier {
  const ext = gl.getExtension('WEBGL_debug_renderer_info'), name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|software/i.test(name)) return 'low';
  const touch = matchMedia('(pointer: coarse)').matches, mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;
  if (touch) return /Apple/.test(name) || (/Adreno \(TM\) [78]|Mali-G7[1-9]|Immortalis/.test(name) && mem >= 6) ? 'medium' : 'low';
  return /Intel|UHD|Iris/i.test(name) ? 'medium' : 'high';
}
const FINISH = {
  uniforms: { tDiffuse: { value: null }, uExp: { value: 1 }, uTime: { value: 0 }, uFade: { value: 0 }, uFadeCol: { value: new THREE.Color('#000') }, uVig: { value: 0.32 }, uGrain: { value: 0.022 }, uPulse: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uExp, uTime, uFade, uVig, uGrain, uPulse; uniform vec3 uFadeCol;
    vec3 aces(vec3 v){ const mat3 A = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v = A * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .432951) + .238081; return clamp(B * (a / b), 0., 1.); }
    void main(){ vec2 d = vUv - .5; float r = dot(d, d); vec3 c = texture2D(tDiffuse, vUv).rgb; if (uPulse > .001) { vec2 o = d * r * .06 * uPulse; c.r = texture2D(tDiffuse, vUv + o).r; c.b = texture2D(tDiffuse, vUv - o).b; }
      c *= uExp * 1.12; float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(c, c * vec3(.86, .95, 1.16), (1. - smoothstep(0., .3, l)) * .5); c *= 1. - uVig * smoothstep(.1, .62, r) * 1.6;
      c = aces(c * 1.35); l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.1); c = mix(c, uFadeCol, uFade); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0001)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy + uTime * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * uGrain; gl_FragColor = vec4(c, 1.); }`,
};
export class Engine {
  readonly renderer: THREE.WebGLRenderer; readonly scene = new THREE.Scene(); readonly camera = new THREE.PerspectiveCamera(62, 1, 0.08, 900);
  readonly q: Quality; private composer: EffectComposer; private bloom: UnrealBloomPass; private finish: ShaderPass; private scale = 1; private slow = 0; private fast = 0;
  constructor(canvas: HTMLCanvasElement, want: Tier | 'auto') {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); this.q = { ...TIERS[want === 'auto' ? guessTier(this.renderer.getContext()) : want] };
    this.renderer.toneMapping = THREE.NoToneMapping; this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.q.msaa }));
    this.composer.addPass(new RenderPass(this.scene, this.camera)); this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.75, 1.0); this.composer.addPass(this.bloom);
    this.finish = new ShaderPass(FINISH); this.composer.addPass(this.finish); addEventListener('resize', () => this.resize()); this.resize();
  }
  get u() { return this.finish.uniforms as typeof FINISH.uniforms; }
  resize() {
    const w = innerWidth, h = innerHeight, a = w / h; this.camera.aspect = a; this.camera.fov = a < 0.8 ? 80 : a < 1.2 ? 70 : 62; this.camera.updateProjectionMatrix();
    const pr = Math.min(devicePixelRatio, this.q.ratio) * this.scale; this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h); this.composer.setPixelRatio(pr); this.composer.setSize(w, h);
  }
  /** Lower the resolution when frames run long, raise it again when there is room. Never below 60%. */
  adapt(dt: number) {
    if (dt > 0.2) return; if (dt > 1 / 38) { this.slow += dt; this.fast = 0; } else if (dt < 1 / 55) { this.fast += dt; this.slow = Math.max(0, this.slow - dt * 2); }
    if (this.slow > 2 && this.scale > 0.6) { this.scale = Math.max(0.6, this.scale - 0.12); this.slow = 0; this.resize(); } else if (this.fast > 12 && this.scale < 1) { this.scale = Math.min(1, this.scale + 0.08); this.fast = 0; this.resize(); }
  }
  private fadeTo = 0; private fadeK = 3;
  fade(to: number, seconds = 0.8, color = '#000') { this.fadeTo = to; this.fadeK = 3 / seconds; this.u.uFadeCol.value.set(color); return new Promise<void>(r => setTimeout(r, seconds * 1000)); }
  render(dt: number, t: number) { const u = this.u; u.uFade.value = Math.abs(u.uFade.value - this.fadeTo) < 0.004 ? this.fadeTo : damp(u.uFade.value, this.fadeTo, this.fadeK, dt); u.uTime.value = t % 97; u.uExp.value = this.renderer.toneMappingExposure; u.uPulse.value = damp(u.uPulse.value, 0, 1.4, dt); this.composer.render(dt); }
}
