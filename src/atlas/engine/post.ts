/**
 * Finishing. Two pictures meet here.
 *
 *   - The live picture: the whole model, drawn and lit by the engine, with
 *     bloom on the true highlights and a filmic tone curve.
 *   - The resting picture: a photograph of the same model from the same point
 *     (rendered offline, see tools/atlas-photo), with the moving things still
 *     alive around it. The turning galaxy and the twinkling stars show through
 *     wherever the photograph is clear, and the beam, the dust and the marks on
 *     the plate are drawn over it, hidden where the instrument is in front.
 *
 * While the visitor moves, the live picture shows. When the eye comes to rest
 * the resting picture dissolves in over it, exactly in register, and the heavy
 * drawing stops: the finest picture is also the cheapest to keep on screen.
 */
import * as THREE from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import type { QualitySettings } from "./config";

/** Look of the final image. */
export const GRADE = {
  exposure: 1.0,
  bloomStrength: 0.17,
  bloomRadius: 0.45,
  /** Only light brighter than this (scene-linear) blooms: lamp, beam core, hot glints. */
  bloomThreshold: 1.75,
  vignette: 0.34,
  grain: 0.02,
} as const;

/** Which part of the scene each pass draws. */
export const LAYER = {
  /** Everything solid. */
  solid: 0,
  /** Light in air and light on glass: drawn over the photograph. */
  light: 1,
  /** Clear glass: part of the photograph, and never hides the light behind it. */
  clear: 2,
  /** The sky. */
  sky: 3,
  /** Drawn only in the resting picture. */
  rest: 4,
} as const;

/** How a photograph lies in the window: photograph uv = window uv × scale + offset. */
export interface PhotoPlacement { scale: THREE.Vector2; offset: THREE.Vector2 }

/** One photograph, with an optional patch: a small area that has several states (the iris). */
export interface Photo {
  texture: THREE.Texture;
  patch?: { texture: THREE.Texture; /** left, bottom, width, height in photograph uv */ rect: THREE.Vector4; states: number };
}

const PHOTO_GLSL = /* glsl */ `
  uniform sampler2D tPhotoA;
  uniform sampler2D tPhotoB;
  uniform float uPhotoMix;
  uniform vec4 uPlace;          // scale.xy, offset.xy
  uniform sampler2D tPatch;
  uniform vec4 uPatchRect;
  uniform vec3 uPatchState;     // lower state, upper state, blend
  uniform float uPatchCount;    // 0 = no patch
  // Colour fills the left half of a photograph, how solid it is the right half.
  vec4 halves(sampler2D picture, vec2 uv) {
    float x = clamp(uv.x, 0.0006, 0.9994) * 0.5;
    float solid = texture2D(picture, vec2(x + 0.5, uv.y)).r;
    return vec4(texture2D(picture, vec2(x, uv.y)).rgb, clamp((solid - 0.012) / 0.976, 0.0, 1.0));
  }
  vec4 readPhoto(vec2 uvWindow) {
    vec2 uv = uvWindow * uPlace.xy + uPlace.zw;
    vec4 a = halves(tPhotoA, uv);
    if (uPatchCount > 0.5) {
      vec2 q = (uv - uPatchRect.xy) / uPatchRect.zw;
      if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) {
        // The states are stacked in one tall picture, the first at the top.
        float y0 = 1.0 - (uPatchState.x + 1.0 - q.y) / uPatchCount;
        float y1 = 1.0 - (uPatchState.y + 1.0 - q.y) / uPatchCount;
        vec4 patchNow = mix(halves(tPatch, vec2(q.x, y0)), halves(tPatch, vec2(q.x, y1)), uPatchState.z);
        vec2 edge = smoothstep(vec2(0.0), vec2(0.03), q) * smoothstep(vec2(0.0), vec2(0.03), 1.0 - q);
        a = mix(a, patchNow, edge.x * edge.y);
      }
    }
    return uPhotoMix > 0.0 ? mix(a, halves(tPhotoB, uv), uPhotoMix) : a;
  }
`;

const VERTEX = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const FINISH_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D tLive;
  uniform sampler2D tRest;
  uniform float uRest;          // 0 = live picture, 1 = resting picture
  uniform float uExposure;
  uniform float uVignette;
  uniform float uGrain;
  uniform float uTime;
  uniform float uAspect;
  uniform float uDim;           // 1 = as lit, 0 = dark
  varying vec2 vUv;
  ${PHOTO_GLSL}

  // ACES filmic curve (Stephen Hill's fit), as used by three.js.
  vec3 RRTAndODTFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
  }
  vec3 acesFilmic(vec3 color) {
    const mat3 inputMat = mat3(
      vec3(0.59719, 0.07600, 0.02840),
      vec3(0.35458, 0.90834, 0.13383),
      vec3(0.04823, 0.01566, 0.83777));
    const mat3 outputMat = mat3(
      vec3(1.60475, -0.10208, -0.00327),
      vec3(-0.53108, 1.10813, -0.07276),
      vec3(-0.07367, -0.00605, 1.07602));
    color *= uExposure / 0.6;
    color = inputMat * color;
    color = RRTAndODTFit(color);
    color = outputMat * color;
    return clamp(color, 0.0, 1.0);
  }
  vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 centred = (vUv - 0.5) * vec2(min(uAspect, 1.6), 1.0);
    float vignette = 1.0 - uVignette * smoothstep(0.25, 1.05, length(centred));
    vec3 color = vec3(0.0);
    if (uRest < 1.0) color += (1.0 - uRest) * acesFilmic(texture2D(tLive, vUv).rgb * vignette);
    if (uRest > 0.0) {
      vec4 photo = readPhoto(vUv);
      color += uRest * min(photo.rgb * vignette + acesFilmic(texture2D(tRest, vUv).rgb * vignette), vec3(1.0));
    }
    color = toSRGB(color * uDim);
    // Fine grain, slightly stronger in the shadows. Also dithers gradients.
    float n = hash(gl_FragCoord.xy + fract(uTime) * 517.0) - 0.5;
    color += n * uGrain * mix(1.0, 0.45, dot(color, vec3(0.299, 0.587, 0.114)));
    gl_FragColor = vec4(color, 1.0);
  }
`;

export interface PostChain {
  setSize: (width: number, height: number, pixelRatio: number) => void;
  /** The photograph in place, and optionally the one it is changing into. */
  setPhoto: (photo: Photo | null, next?: Photo | null, mix?: number) => void;
  setPlacement: (placement: PhotoPlacement) => void;
  setPatchState: (value: number) => void;
  /** Have the driver make every shader in the background, for the targets they will draw to. */
  prepare: () => Promise<unknown>;
  render: (time: number, rest: number, dim: number) => void;
  dispose: () => void;
}

export function createPostChain(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, quality: QualitySettings): PostChain {
  const options = { type: THREE.HalfFloatType, depthBuffer: true } as const;
  const live = new THREE.WebGLRenderTarget(4, 4, { ...options, samples: quality.msaaSamples });
  const rest = new THREE.WebGLRenderTarget(4, 4, { ...options, samples: 0 });
  const bloom = quality.bloom ? new UnrealBloomPass(new THREE.Vector2(4, 4), GRADE.bloomStrength, GRADE.bloomRadius, GRADE.bloomThreshold) : null;

  const empty = new THREE.DataTexture(new Uint8Array(4), 1, 1);
  empty.needsUpdate = true;
  const photo = {
    tPhotoA: { value: empty as THREE.Texture },
    tPhotoB: { value: empty as THREE.Texture },
    uPhotoMix: { value: 0 },
    uPlace: { value: new THREE.Vector4(1, 1, 0, 0) },
    tPatch: { value: empty as THREE.Texture },
    uPatchRect: { value: new THREE.Vector4(0, 0, 1, 1) },
    uPatchState: { value: new THREE.Vector3() },
    uPatchCount: { value: 0 },
  };
  const finish = new THREE.ShaderMaterial({
    uniforms: {
      ...photo,
      tLive: { value: live.texture },
      tRest: { value: rest.texture },
      uRest: { value: 0 },
      uExposure: { value: GRADE.exposure },
      uVignette: { value: GRADE.vignette },
      uGrain: { value: GRADE.grain },
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uDim: { value: 1 },
    },
    vertexShader: VERTEX,
    fragmentShader: FINISH_FRAGMENT,
    depthTest: false,
    depthWrite: false,
  });
  // The photograph's own solidity, cut out of the sky before the light is added.
  const mask = new THREE.ShaderMaterial({
    uniforms: photo,
    vertexShader: VERTEX,
    fragmentShader: /* glsl */ `precision highp float; varying vec2 vUv; ${PHOTO_GLSL} void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, readPhoto(vUv).a); }`,
    blending: THREE.CustomBlending,
    blendSrc: THREE.ZeroFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
  const finishQuad = new FullScreenQuad(finish);
  const maskQuad = new FullScreenQuad(mask);

  const renderRest = () => {
    const mainMask = camera.layers.mask;
    const { autoClear } = renderer;
    const shadows = renderer.shadowMap.autoUpdate;
    const background = scene.background;
    renderer.shadowMap.autoUpdate = false;
    scene.background = null;
    renderer.setRenderTarget(rest);
    renderer.autoClear = false;
    renderer.setClearColor(0x000000, 1);
    renderer.clear();
    camera.layers.set(LAYER.sky);
    renderer.render(scene, camera);
    maskQuad.render(renderer);
    renderer.clearDepth();
    camera.layers.set(LAYER.solid);
    scene.overrideMaterial = depthOnly;
    renderer.render(scene, camera);
    scene.overrideMaterial = null;
    camera.layers.set(LAYER.light);
    camera.layers.enable(LAYER.rest);
    renderer.render(scene, camera);
    camera.layers.mask = mainMask;
    scene.background = background;
    renderer.autoClear = autoClear;
    renderer.shadowMap.autoUpdate = shadows;
  };

  return {
    setSize: (width, height, pixelRatio) => {
      const w = Math.max(2, Math.round(width * pixelRatio));
      const h = Math.max(2, Math.round(height * pixelRatio));
      live.setSize(w, h);
      rest.setSize(w, h);
      bloom?.setSize(w, h);
      finish.uniforms.uAspect.value = width / Math.max(height, 1);
    },
    setPhoto: (now, next = null, mix = 0) => {
      photo.tPhotoA.value = now?.texture ?? empty;
      photo.tPhotoB.value = next?.texture ?? empty;
      photo.uPhotoMix.value = next ? mix : 0;
      photo.uPatchCount.value = now?.patch?.states ?? 0;
      if (now?.patch) {
        photo.tPatch.value = now.patch.texture;
        photo.uPatchRect.value.copy(now.patch.rect);
      }
    },
    setPlacement: ({ scale, offset }) => photo.uPlace.value.set(scale.x, scale.y, offset.x, offset.y),
    setPatchState: (value) => {
      const last = Math.max(0, photo.uPatchCount.value - 1);
      const at = Math.min(last, Math.max(0, value));
      photo.uPatchState.value.set(Math.floor(at), Math.min(last, Math.floor(at) + 1), at - Math.floor(at));
    },
    prepare: () => {
      const sheet = new THREE.PlaneGeometry(2, 2);
      // The sheets these are really drawn on carry no normals, and three makes a different shader when they do.
      sheet.deleteAttribute("normal");
      // Whatever the photograph is already drawn with stays as it is: made again, the next frame would have to wait for it.
      const inUse = (material: THREE.Material) => Boolean((renderer.properties.get(material) as { currentProgram?: unknown }).currentProgram);
      const over = (materials: THREE.Material[]) => {
        const set = new THREE.Scene();
        for (const material of materials) if (!inUse(material)) set.add(new THREE.Mesh(sheet, material));
        return set;
      };
      const fresh: THREE.Object3D[] = [];
      scene.traverse((object) => {
        const { material } = object as THREE.Mesh;
        if (material && ![material].flat().every(inUse)) fresh.push(object);
      });
      // Only these are made, but under the lights and reflections of the whole scene.
      const rest = { traverse: (visit: (object: THREE.Object3D) => void) => fresh.forEach(visit), traverseVisible: () => undefined } as unknown as THREE.Object3D;
      const passes = bloom ? [bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial] : [];
      renderer.setRenderTarget(live);
      const jobs = [renderer.compileAsync(rest, camera, scene), renderer.compileAsync(over([mask, ...passes]), camera)];
      renderer.setRenderTarget(null);
      jobs.push(renderer.compileAsync(over([finish]), camera));
      return Promise.all(jobs).finally(() => sheet.dispose());
    },
    render: (time, amount, dim) => {
      if (amount < 1) {
        renderer.setRenderTarget(live);
        renderer.clear();
        renderer.render(scene, camera);
        bloom?.render(renderer, live, live, 0, false);
      }
      if (amount > 0) renderRest();
      finish.uniforms.uRest.value = amount;
      finish.uniforms.uTime.value = time;
      finish.uniforms.uDim.value = dim;
      renderer.setRenderTarget(null);
      finishQuad.render(renderer);
    },
    dispose: () => {
      live.dispose();
      rest.dispose();
      bloom?.dispose();
      finish.dispose();
      mask.dispose();
      depthOnly.dispose();
      empty.dispose();
      finishQuad.dispose();
      maskQuad.dispose();
    },
  };
}
