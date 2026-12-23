// Still water. Higher tiers mirror the world; the low tier reflects the sky only.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { noiseTexture } from './surfaces';
import { shared } from './materials';

export function water(geo: THREE.BufferGeometry, o: { deep: string; tint: string; mirror: boolean; res?: number; ripple?: number }): THREE.Mesh {
  const deep = new THREE.Color(o.deep), tint = new THREE.Color(o.tint);
  const NORMAL = `vec2 q = vP.xz; vec2 n1 = texture2D(uNoise, q * .06 + uTime * .006).rg - .5, n2 = texture2D(uNoise, q * .17 - uTime * .011).gb - .5; vec2 n = (n1 + n2 * .7) * uRip;`;
  if (o.mirror) {
    const r = new Reflector(geo, { textureWidth: o.res ?? 512, textureHeight: o.res ?? 512, clipBias: 0.01, multisample: 0, shader: { name: 'StillWater',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uNoise: { value: noiseTexture() }, uTime: shared.uTime, uDeep: { value: deep }, uTint: { value: tint }, uRip: { value: o.ripple ?? 0.35 }, uSunDir: shared.uSunDir, uSunCol: shared.uSunCol },
      vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vP; void main(){ vUv = textureMatrix * vec4(position, 1.); vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform sampler2D tDiffuse, uNoise; uniform vec3 uDeep, uTint, uSunDir, uSunCol; uniform float uTime, uRip; varying vec4 vUv; varying vec3 vP;
        void main(){ ${NORMAL} vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP); vec2 uv = vUv.xy / vUv.w + n * .12 / (1. + dist * .03); vec3 ref = texture2D(tDiffuse, uv).rgb;
          float f = .06 + .94 * pow(1. - max(0., v.y), 3.2); vec3 N = normalize(vec3(n.x * .5, 1., n.y * .5)); float sp = pow(max(0., dot(reflect(-v, N), uSunDir)), 260.);
          gl_FragColor = vec4(mix(uDeep, uTint, .25 + n.x) * .55 * (1. - f) + ref * (f * .85 + .1) + uSunCol * sp * 3., 1.); }` } });
    // The mirror pass must not blow out the scene's own exposure or shadows; Reflector restores those itself.
    return r as unknown as THREE.Mesh;
  }
  return new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { uNoise: { value: noiseTexture() }, uTime: shared.uTime, uDeep: { value: deep }, uTint: { value: tint }, uRip: { value: o.ripple ?? 0.35 }, uSunDir: shared.uSunDir, uSunCol: shared.uSunCol },
    vertexShader: 'varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D uNoise; uniform vec3 uDeep, uTint, uSunDir, uSunCol; uniform float uTime, uRip; varying vec3 vP;
      void main(){ ${NORMAL} vec3 v = normalize(cameraPosition - vP); float f = .05 + .95 * pow(1. - max(0., v.y), 3.); vec3 N = normalize(vec3(n.x, 1., n.y)); float sp = pow(max(0., dot(reflect(-v, N), uSunDir)), 180.);
        gl_FragColor = vec4(mix(uDeep, uTint, f * .9 + n.x * .5) + uSunCol * sp * 3., 1.); }` }));
}
