// Shared materials, plus the two things every material in this world can do: condense (reveal) and sway (wind).
import * as THREE from 'three';
import { surface, type SurfaceName } from './surfaces';

/** Values every patched shader reads. */
export const shared = {
  uTime: { value: 0 }, uWind: { value: 1 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) },
};
/** A set of matter that appears outward from a point. r = 0 is absent, 1 is whole. */
export class Layer {
  readonly uR = { value: -1 }; readonly uO = { value: new THREE.Vector3() }; readonly uGlow = { value: new THREE.Color('#ffce8a') };
  readonly objects: THREE.Object3D[] = [];
  constructor(origin: THREE.Vector3, public reach = 30, glow = '#ffce8a') { this.uO.value.copy(origin); this.uGlow.value.set(glow); }
  set(t: number) { this.uR.value = t >= 1 ? 1e4 : t * this.reach; const v = t > 0.001; for (const o of this.objects) o.visible = v; }
}

type Std = THREE.MeshStandardMaterial;
interface Patch { layer?: Layer; sway?: number; soft?: boolean; fresnel?: boolean }
export function patch<T extends Std>(m: T, p: Patch): T {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared);
    const vary = 'varying vec3 vW;\n';
    s.vertexShader = vary + 'uniform float uTime, uWind;\n' + s.vertexShader;
    if (p.sway) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 ip = vec3(0.);
      #ifdef USE_INSTANCING
        ip = instanceMatrix[3].xyz;
      #endif
      float ph = ip.x * .7 + ip.z * .9 + ip.y * .4; float a = ${p.sway.toFixed(3)} * uWind * uv.y;
      transformed.x += a * (sin(uTime * 1.1 + ph) + .5 * sin(uTime * 2.7 + ph * 2.3)); transformed.z += a * cos(uTime * .9 + ph * 1.3); }`);
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w4 = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        w4 = instanceMatrix * w4;
      #endif
      vW = (modelMatrix * w4).xyz; }`);
    let head = vary + 'uniform vec3 uSunDir, uSunCol;\n', cut = '', glow = '';
    if (p.layer) {
      s.uniforms.uR = p.layer.uR; s.uniforms.uO = p.layer.uO; s.uniforms.uGlow = p.layer.uGlow;
      head += `uniform float uR; uniform vec3 uO, uGlow;
        float h3(vec3 q){ return fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        float n3(vec3 q){ vec3 i = floor(q), f = fract(q); f = f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }\n`;
      cut = 'float edge = uR - distance(vW, uO) - n3(vW * 3.) * 1.6; if (edge < 0.) discard;\n';
      glow = 'totalEmissiveRadiance += uGlow * 3. * (1. - smoothstep(0., .7, edge));\n';
    }
    if (p.soft) {
      // Leaves: lit as one soft mass, and glowing when the sun is behind them.
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', 'normal = normalize(vNormal);');
      glow += 'totalEmissiveRadiance += diffuseColor.rgb * uSunCol * .55 * pow(max(0., dot(normalize(vW - cameraPosition), uSunDir)), 3.);\n';
    }
    s.fragmentShader = head + s.fragmentShader.replace('#include <clipping_planes_fragment>', cut + '#include <clipping_planes_fragment>').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + glow);
    if (p.fresnel) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a = mix(diffuseColor.a, .75, pow(1. - abs(dot(normalize(vViewPosition), normal)), 4.));\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => `eib${p.layer ? 1 : 0}|${p.sway ?? 0}|${p.soft ? 1 : 0}|${p.fresnel ? 1 : 0}`;
  return m;
}

export type MatName = SurfaceName | 'iron' | 'brass' | 'glass' | 'glow' | 'dark' | 'gold' | 'crystal';
export const isSurface = (m: MatName): m is SurfaceName => !['iron', 'brass', 'glass', 'glow', 'dark', 'gold', 'crystal'].includes(m);
const base = new Map<MatName, Std>();
function make(name: MatName): Std {
  const o = { vertexColors: true };
  if (isSurface(name)) { const s = surface(name); return new THREE.MeshStandardMaterial({ ...o, map: s.map, normalMap: s.normalMap, roughnessMap: s.roughnessMap, roughness: 1, metalness: 0 }); }
  const metal = (extra: THREE.MeshStandardMaterialParameters) => { const s = surface('metal'); return new THREE.MeshStandardMaterial({ ...o, map: s.map, normalMap: s.normalMap, roughnessMap: s.roughnessMap, ...extra }); };
  switch (name) {
    case 'iron': return metal({ metalness: 0.75, roughness: 1.15 });
    case 'brass': return metal({ metalness: 1, roughness: 0.75 });
    case 'gold': return metal({ metalness: 1, roughness: 0.5 });
    case 'glass': return new THREE.MeshStandardMaterial({ ...o, color: 0x3a3f44, transparent: true, opacity: 0.12, roughness: 0.06, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 });
    case 'crystal': return new THREE.MeshStandardMaterial({ ...o, color: 0x667788, transparent: true, opacity: 0.26, roughness: 0.03, metalness: 0.2, depthWrite: false, envMapIntensity: 2.2 });
    case 'glow': return new THREE.MeshStandardMaterial({ ...o, color: 0x000000, emissive: 0xffffff, roughness: 1 });
    default: return new THREE.MeshStandardMaterial({ ...o, roughness: 0.9 });
  }
}
/** Glow surfaces take their colour from vertex colours, with intensity in the tint. */
function finish(name: MatName, m: Std, layer?: Layer) {
  patch(m, { layer, fresnel: name === 'glass' || name === 'crystal' });
  if (name === 'glow') { const prev = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;'); }; const k = m.customProgramCacheKey(); m.customProgramCacheKey = () => k + 'glow'; }
  return m;
}
export function material(name: MatName, layer?: Layer): Std {
  if (!layer) { let m = base.get(name); if (!m) base.set(name, (m = finish(name, make(name)))); return m; }
  return finish(name, make(name), layer);
}
export const metresOf = (m: MatName) => (isSurface(m) ? surface(m).metres : 1.4);
