"use client";

import * as THREE from "three";

/**
 * Procedural surface textures for the miniature world, drawn once on a canvas
 * at start-up so the page ships no image files. Each texture is a few hundred
 * pixels square and tiles across the surface it covers. Colour maps are kept
 * close to white so a material's own colour still decides the hue.
 */

export type Surface = {
  map: THREE.CanvasTexture;
  normalMap?: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
};

/** Deterministic hash noise so every visit draws the same grain. */
function hash(x: number, y: number, seed: number) {
  let h = (x * 374761393 + y * 668265263 + seed * 982451653) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function fade(t: number) {
  return t * t * (3 - 2 * t);
}

/** Tiling value noise in [0, 1] with `period` cells across the texture. */
function valueNoise(u: number, v: number, period: number, seed: number) {
  const x = u * period;
  const y = v * period;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = fade(x - x0);
  const fy = fade(y - y0);
  const wrap = (n: number) => ((n % period) + period) % period;
  const a = hash(wrap(x0), wrap(y0), seed);
  const b = hash(wrap(x0 + 1), wrap(y0), seed);
  const c = hash(wrap(x0), wrap(y0 + 1), seed);
  const d = hash(wrap(x0 + 1), wrap(y0 + 1), seed);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}

/** Layered noise in [0, 1]. */
function fbm(u: number, v: number, period: number, seed: number, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let total = 0;
  let p = period;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(u, v, p, seed + i * 17) * amp;
    total += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / total;
}

type Pixel = (u: number, v: number, x: number, y: number) => [number, number, number];

function paint(size: number, fn: Pixel) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b] = fn(x / size, y / size, x, y);
      const i = (y * size + x) * 4;
      d[i] = Math.max(0, Math.min(255, r));
      d[i + 1] = Math.max(0, Math.min(255, g));
      d[i + 2] = Math.max(0, Math.min(255, b));
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/** Tangent-space normal map from a height field in [0, 1]. */
function normalFromHeight(size: number, height: (x: number, y: number) => number, strength: number) {
  return paint(size, (_u, _v, x, y) => {
    const w = (i: number) => ((i % size) + size) % size;
    const l = height(w(x - 1), y);
    const r = height(w(x + 1), y);
    const u = height(x, w(y - 1));
    const d = height(x, w(y + 1));
    const nx = (l - r) * strength;
    const ny = (d - u) * strength;
    const len = Math.hypot(nx, ny, 1);
    return [((nx / len) * 0.5 + 0.5) * 255, ((ny / len) * 0.5 + 0.5) * 255, (1 / len) * 0.5 * 255 + 127.5];
  });
}

function texture(canvas: HTMLCanvasElement, srgb: boolean, anisotropy: number) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = anisotropy;
  t.needsUpdate = true;
  return t;
}

/* ---------- individual surfaces ---------- */

/** Oak floorboards: four planks across, grain streaks, a darker seam. Tiles every 2 m. */
function planks(): Surface {
  const size = 512;
  const planksAcross = 6;
  const height = (x: number, y: number) => {
    const u = x / size;
    const v = y / size;
    const lane = Math.floor(u * planksAcross);
    const inLane = u * planksAcross - lane;
    // Boards are staggered: every other lane shifts its end joints.
    const joint = ((v + lane * 0.37) % 0.5) < 0.012 ? 1 : 0;
    const seam = inLane < 0.03 || inLane > 0.97 ? 1 : 0;
    const grain = fbm(u * 0.5 + lane * 0.13, v * 6, 8, 3 + lane, 3);
    return 0.5 + (grain - 0.5) * 0.18 - seam * 0.5 - joint * 0.5;
  };
  const map = paint(size, (u, v) => {
    const lane = Math.floor(u * planksAcross);
    const inLane = u * planksAcross - lane;
    const joint = ((v + lane * 0.37) % 0.5) < 0.012;
    const seam = inLane < 0.025 || inLane > 0.975;
    const tone = 0.82 + (hash(lane, 0, 9) - 0.5) * 0.18;
    const grain = fbm(u * 0.5 + lane * 0.13, v * 6, 8, 3 + lane, 3);
    const streak = Math.pow(Math.abs(Math.sin((v * 40 + grain * 6 + lane) * Math.PI)), 6) * 0.08;
    let l = tone + (grain - 0.5) * 0.22 - streak;
    if (seam || joint) l *= 0.6;
    return [255 * l, 255 * l * 0.985, 255 * l * 0.96];
  });
  return {
    map: texture(map, true, 8),
    normalMap: texture(normalFromHeight(size, height, 3.5), false, 8),
  };
}

/** Paving slabs with grout and a weathered surface. Four slabs per tile. */
function slabs(): Surface {
  const size = 256;
  const n = 4;
  const height = (x: number, y: number) => {
    const u = x / size;
    const v = y / size;
    const gu = Math.abs(((u * n) % 1) - 0.5) > 0.47 ? 1 : 0;
    const gv = Math.abs(((v * n) % 1) - 0.5) > 0.47 ? 1 : 0;
    return 0.5 + (fbm(u, v, 24, 21, 3) - 0.5) * 0.25 - Math.max(gu, gv) * 0.45;
  };
  const map = paint(size, (u, v) => {
    const cu = Math.floor(u * n);
    const cv = Math.floor(v * n);
    const gu = Math.abs(((u * n) % 1) - 0.5) > 0.465;
    const gv = Math.abs(((v * n) % 1) - 0.5) > 0.465;
    const tone = 0.9 + (hash(cu, cv, 5) - 0.5) * 0.12;
    const wear = (fbm(u, v, 12, 31, 3) - 0.5) * 0.14;
    let l = tone + wear;
    if (gu || gv) l = 0.62 + wear;
    return [255 * l, 255 * l, 255 * l * 0.98];
  });
  return {
    map: texture(map, true, 8),
    normalMap: texture(normalFromHeight(size, height, 2.5), false, 8),
  };
}

/** Small ceramic kitchen tiles with light grout. Eight tiles per tile. */
function tiles(): Surface {
  const size = 256;
  const n = 8;
  const height = (x: number, y: number) => {
    const u = x / size;
    const v = y / size;
    const g = Math.abs(((u * n) % 1) - 0.5) > 0.45 || Math.abs(((v * n) % 1) - 0.5) > 0.45 ? 1 : 0;
    return 0.6 - g * 0.5;
  };
  const map = paint(size, (u, v) => {
    const cu = Math.floor(u * n);
    const cv = Math.floor(v * n);
    const g = Math.abs(((u * n) % 1) - 0.5) > 0.45 || Math.abs(((v * n) % 1) - 0.5) > 0.45;
    const tone = 0.93 + (hash(cu, cv, 8) - 0.5) * 0.07;
    const l = g ? 0.78 : tone + (fbm(u, v, 16, 40, 2) - 0.5) * 0.04;
    return [255 * l, 255 * l, 255 * l];
  });
  return {
    map: texture(map, true, 8),
    normalMap: texture(normalFromHeight(size, height, 2), false, 8),
  };
}

/** Asphalt: fine aggregate speckle with slightly darker patches. */
function asphalt(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x, y) => {
    const speck = hash(x, y, 77);
    const patch = fbm(u, v, 3, 50, 3);
    const l = 0.74 + (patch - 0.5) * 0.18 + (speck - 0.5) * 0.22;
    return [255 * l, 255 * l, 255 * l * 1.02];
  });
  const rough = paint(size, (_u, _v, x, y) => {
    const l = 0.9 + (hash(x, y, 78) - 0.5) * 0.2;
    return [255 * l, 255 * l, 255 * l];
  });
  return { map: texture(map, true, 4), roughnessMap: texture(rough, false, 4) };
}

/** Lawn: blotchy green noise with brighter blades. */
function grass(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x, y) => {
    const blotch = fbm(u, v, 4, 90, 4);
    const blade = Math.pow(hash(x, y, 91), 9) * 0.5;
    const l = 0.8 + (blotch - 0.5) * 0.4 + blade;
    return [255 * l * 0.96, 255 * l, 255 * l * 0.9];
  });
  return { map: texture(map, true, 4) };
}

/** Bare ground: dusty gravel. */
function gravel(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x, y) => {
    const base = fbm(u, v, 5, 120, 4);
    const stone = Math.pow(hash(x, y, 121), 6) * 0.3;
    const l = 0.84 + (base - 0.5) * 0.24 + stone;
    return [255 * l, 255 * l * 0.99, 255 * l * 0.96];
  });
  return { map: texture(map, true, 4) };
}

/** Painted plaster: a faint mottle in colour and roughness. */
function plaster(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x, y) => {
    const l = 0.96 + (fbm(u, v, 6, 200, 4) - 0.5) * 0.07 + (hash(x, y, 201) - 0.5) * 0.02;
    return [255 * l, 255 * l, 255 * l];
  });
  const rough = paint(size, (u, v) => {
    const l = 0.85 + (fbm(u, v, 10, 210, 3) - 0.5) * 0.3;
    return [255 * l, 255 * l, 255 * l];
  });
  return { map: texture(map, true, 4), roughnessMap: texture(rough, false, 4) };
}

/** Woven cloth: a fine diagonal weave. */
function fabric(): Surface {
  const size = 128;
  const map = paint(size, (_u, _v, x, y) => {
    const weave = ((x + y) % 4 < 2 ? 1 : 0) * 0.05 + ((x - y + 256) % 4 < 2 ? 1 : 0) * 0.03;
    const l = 0.93 + weave + (hash(x, y, 300) - 0.5) * 0.04;
    return [255 * l, 255 * l, 255 * l];
  });
  return { map: texture(map, true, 4) };
}

/** Brushed stainless steel: horizontal streaks in the roughness. */
function steel(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x) => {
    const streak = fbm(u * 0.02, v, 64, 400, 2);
    const l = 0.96 + (streak - 0.5) * 0.08 + (hash(x, 0, 401) - 0.5) * 0.02;
    return [255 * l, 255 * l, 255 * l];
  });
  const rough = paint(size, (u, v) => {
    const streak = fbm(u * 0.02, v, 96, 410, 2);
    const l = 0.75 + (streak - 0.5) * 0.5;
    return [255 * l, 255 * l, 255 * l];
  });
  return { map: texture(map, true, 8), roughnessMap: texture(rough, false, 8) };
}

/** Flat-woven rug with a border stripe. */
function rug(): Surface {
  const size = 256;
  const map = paint(size, (u, v, x, y) => {
    const border = u < 0.06 || u > 0.94 || v < 0.06 || v > 0.94 ? 0.82 : 1;
    const stripe = Math.abs(v - 0.5) < 0.3 && Math.abs(u - 0.5) < 0.3 && ((Math.floor(v * 24) % 2) === 0) ? 0.95 : 1;
    const weave = (x + y) % 2 === 0 ? 0.03 : 0;
    const l = (0.94 + weave) * border * stripe;
    return [255 * l, 255 * l, 255 * l];
  });
  return { map: texture(map, true, 4) };
}

const BUILDERS = { planks, slabs, tiles, asphalt, grass, gravel, plaster, fabric, steel, rug } as const;
export type SurfaceName = keyof typeof BUILDERS;

const cache = new Map<SurfaceName, Surface>();

/** The named surface, drawn on first use. Returns null when there is no DOM (server render). */
export function surface(name: SurfaceName): Surface | null {
  if (typeof document === "undefined") return null;
  let s = cache.get(name);
  if (!s) {
    s = BUILDERS[name]();
    cache.set(name, s);
  }
  return s;
}

/**
 * A copy of a surface's textures with their own repeat, so one drawing can
 * cover surfaces of different sizes. `metres` is how many world units one
 * tile of the texture spans.
 */
export function tiled(name: SurfaceName, width: number, depth: number, metres: number) {
  const s = surface(name);
  if (!s) return null;
  const key = `${name}|${width}|${depth}|${metres}`;
  let t = tiledCache.get(key);
  if (!t) {
    const rep = (tex: THREE.CanvasTexture) => {
      const c = tex.clone();
      c.repeat.set(width / metres, depth / metres);
      c.needsUpdate = true;
      return c;
    };
    t = {
      map: rep(s.map),
      normalMap: s.normalMap ? rep(s.normalMap) : undefined,
      roughnessMap: s.roughnessMap ? rep(s.roughnessMap) : undefined,
    };
    tiledCache.set(key, t);
  }
  return t;
}
const tiledCache = new Map<string, Surface>();
