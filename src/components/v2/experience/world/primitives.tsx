"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ACCENT } from "@/components/theme/accent";
import { C } from "./palette";
import { LeafyPlant, LeafyTree } from "./Foliage";
import { surface, tiled, type SurfaceName } from "./textures";

type V3 = [number, number, number];

/* ---------- shared materials and geometry ---------- */

export type Finish = {
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
  /** Procedural surface drawn under the colour, with UVs in world metres. */
  surface?: SurfaceName;
  /** Strength of the surface's normal map. */
  bump?: number;
  envMapIntensity?: number;
  flatShading?: boolean;
  doubleSided?: boolean;
};

const materials = new Map<string, THREE.MeshStandardMaterial>();

/**
 * One material per distinct look, shared by every mesh that uses it. The
 * world is built from hundreds of boxes; sharing keeps shader compiles and
 * state changes down, and nothing in the scene mutates these materials.
 */
export function finish(f: Finish): THREE.MeshStandardMaterial {
  const key = [
    f.color,
    f.roughness ?? 0.85,
    f.metalness ?? 0,
    f.emissive ?? "",
    f.emissiveIntensity ?? 0,
    f.opacity ?? 1,
    f.surface ?? "",
    f.bump ?? 1,
    f.envMapIntensity ?? 1,
    f.flatShading ? 1 : 0,
    f.doubleSided ? 1 : 0,
  ].join("|");
  let m = materials.get(key);
  if (m) return m;
  const s = f.surface ? surface(f.surface) : null;
  const transparent = f.opacity !== undefined && f.opacity < 1;
  m = new THREE.MeshStandardMaterial({
    color: f.color,
    roughness: f.roughness ?? 0.85,
    metalness: f.metalness ?? 0,
    emissive: f.emissive ?? "#000000",
    emissiveIntensity: f.emissiveIntensity ?? 0,
    transparent,
    opacity: f.opacity ?? 1,
    map: s?.map ?? null,
    normalMap: s?.normalMap ?? null,
    normalScale: new THREE.Vector2(f.bump ?? 1, f.bump ?? 1),
    roughnessMap: s?.roughnessMap ?? null,
    envMapIntensity: f.envMapIntensity ?? 1,
    flatShading: f.flatShading ?? false,
    side: f.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
  });
  materials.set(key, m);
  return m;
}

const boxes = new Map<string, THREE.BufferGeometry>();

/**
 * A box with softly rounded edges so light catches them the way it does on
 * real joinery and masonry. UVs are scaled to world metres so a tiling surface
 * keeps its size whatever the box's dimensions.
 */
function boxGeometry(size: V3, radius: number, metres: number) {
  const key = `${size.join(",")}|${radius}|${metres}`;
  let g = boxes.get(key);
  if (g) return g;
  const [w, h, d] = size;
  g = radius > 0 ? new RoundedBoxGeometry(w, h, d, 2, radius) : new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const n = g.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(n.getX(i));
    const ny = Math.abs(n.getY(i));
    const nz = Math.abs(n.getZ(i));
    // Scale each face's 0..1 UVs by that face's size in metres.
    const [su, sv] = nx >= ny && nx >= nz ? [d, h] : ny >= nz ? [w, d] : [w, h];
    uv.setXY(i, (uv.getX(i) * su) / metres, (uv.getY(i) * sv) / metres);
  }
  uv.needsUpdate = true;
  boxes.set(key, g);
  return g;
}

/** Edge radius that suits a box: a few centimetres, never more than a third of its thinnest side. */
function autoRadius(size: V3) {
  const min = Math.min(...size);
  return Math.min(0.025, min * 0.3);
}

/** A shaded box with rounded edges and an optional surface texture. */
export function Box({
  size,
  position,
  rotation,
  castShadow = true,
  receiveShadow = true,
  radius,
  metres = 2,
  ...look
}: Finish & {
  size: V3;
  position: V3;
  rotation?: V3;
  castShadow?: boolean;
  receiveShadow?: boolean;
  /** Edge radius; defaults to a few centimetres. 0 gives sharp edges. */
  radius?: number;
  /** World size of one texture tile. */
  metres?: number;
}) {
  // Geometry and material are both cached by their parameters. Plain colours
  // go into the vertices so boxes with the same finish batch into one mesh.
  const r = radius ?? autoRadius(size);
  const isPlain = plain(look);
  const geometry = isPlain
    ? tintGeometry(`box|${size.join(",")}|${r}`, look.color, () => boxGeometry(size, r, metres).clone())
    : boxGeometry(size, r, metres);
  const material = isPlain
    ? tintMaterial({ roughness: look.roughness, metalness: look.metalness, envMapIntensity: look.envMapIntensity })
    : finish(look);
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      geometry={geometry}
      material={material}
    />
  );
}

/**
 * A flat textured surface lying on the ground: floors, lawns, pavements and
 * roads. The texture tiles every `metres` world units.
 */
export function Floor({
  size,
  position,
  rotation = 0,
  color,
  surface: name,
  metres = 2,
  roughness = 1,
  bump = 1,
  receiveShadow = true,
}: {
  size: [number, number];
  position: V3;
  /** Turn about the vertical axis. */
  rotation?: number;
  color: string;
  surface: SurfaceName;
  metres?: number;
  roughness?: number;
  bump?: number;
  receiveShadow?: boolean;
}) {
  const material = useMemo(() => {
    const t = tiled(name, size[0], size[1], metres);
    return new THREE.MeshStandardMaterial({
      color,
      roughness,
      map: t?.map ?? null,
      normalMap: t?.normalMap ?? null,
      normalScale: new THREE.Vector2(bump, bump),
      roughnessMap: t?.roughnessMap ?? null,
    });
  }, [name, size, metres, color, roughness, bump]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, rotation]} position={position} receiveShadow={receiveShadow} material={material}>
      <planeGeometry args={size} />
    </mesh>
  );
}

export function Cyl({
  r,
  h,
  position,
  rotation,
  color,
  rTop,
  segments = 20,
  castShadow = true,
  roughness = 0.85,
  metalness = 0,
  surface: tex,
}: {
  r: number;
  h: number;
  position: V3;
  rotation?: V3;
  color: string;
  rTop?: number;
  segments?: number;
  castShadow?: boolean;
  roughness?: number;
  metalness?: number;
  surface?: SurfaceName;
}) {
  if (tex) {
    return (
      <mesh position={position} rotation={rotation} castShadow={castShadow} receiveShadow material={finish({ color, roughness, metalness, surface: tex })}>
        <cylinderGeometry args={[rTop ?? r, r, h, segments]} />
      </mesh>
    );
  }
  const geometry = tintGeometry(`cyl|${rTop ?? r}|${r}|${h}|${segments}`, color, () => new THREE.CylinderGeometry(rTop ?? r, r, h, segments));
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow
      geometry={geometry}
      material={tintMaterial({ roughness, metalness })}
    />
  );
}

export function Ball({
  r,
  position,
  color,
  castShadow = true,
  roughness = 0.7,
}: {
  r: number;
  position: V3;
  color: string;
  castShadow?: boolean;
  roughness?: number;
}) {
  const geometry = tintGeometry(`ball|${r}`, color, () => new THREE.SphereGeometry(r, 24, 18));
  return <mesh position={position} castShadow={castShadow} receiveShadow geometry={geometry} material={tintMaterial({ roughness })} />;
}

/* ---------- Characters ---------- */

export type PersonRole =
  | "customer"
  | "cashier"
  | "waiter"
  | "chef"
  | "manager"
  | "owner";

const ROLE_STYLE: Record<
  PersonRole,
  { shirt: string; pants: string; apron?: string; hat?: boolean; shoes?: string }
> = {
  customer: { shirt: C.shirt[0], pants: "#3b4a6b", shoes: "#2a2622" },
  cashier: { shirt: "#f3efe6", pants: "#2f3448", apron: C.navy, shoes: "#1c1c1c" },
  waiter: { shirt: "#f3efe6", pants: "#1c1c1c", apron: "#1c1c1c", shoes: "#1c1c1c" },
  chef: { shirt: "#ffffff", pants: "#2f3448", apron: "#d9d4ca", hat: true, shoes: "#1c1c1c" },
  manager: { shirt: C.teal, pants: "#2f3448", shoes: "#3a2c22" },
  owner: { shirt: C.olive, pants: "#3b3b3b", shoes: "#2a2622" },
};

/* ---------- merged figure geometry ---------- */

export type Piece = { geometry: THREE.BufferGeometry; color: string | THREE.Color; position: V3; rotation?: V3; scale?: V3 };

const _pm = new THREE.Matrix4();
const _pq = new THREE.Quaternion();
const _pe = new THREE.Euler();
const _pc = new THREE.Color();

/** Transform a piece into place and paint every vertex with its colour. */
function placePiece(p: Piece) {
  const g = p.geometry;
  _pe.set(...(p.rotation ?? [0, 0, 0]));
  _pq.setFromEuler(_pe);
  _pm.compose(new THREE.Vector3(...p.position), _pq, new THREE.Vector3(...(p.scale ?? [1, 1, 1])));
  g.applyMatrix4(_pm);
  _pc.set(p.color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = _pc.r;
    colors[i * 3 + 1] = _pc.g;
    colors[i * 3 + 2] = _pc.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  // Only the attributes every primitive shares can be merged.
  for (const name of Object.keys(g.attributes)) {
    if (name !== "position" && name !== "normal" && name !== "uv" && name !== "color") g.deleteAttribute(name);
  }
  return g;
}

/** Merge coloured pieces into one geometry for a single draw call. */
export function mergePieces(pieces: Piece[]) {
  const merged = mergeGeometries(pieces.map(placePiece));
  if (!merged) throw new Error("pieces could not be merged");
  return merged;
}

const tinted = new Map<string, THREE.MeshStandardMaterial>();

/** Shared materials for vertex-coloured geometry, so every tinted mesh can be batched together. */
export function tintMaterial(opts: { flat?: boolean; roughness?: number; metalness?: number; envMapIntensity?: number } = {}) {
  const key = `${opts.flat ? 1 : 0}|${opts.roughness ?? 0.85}|${opts.metalness ?? 0}|${opts.envMapIntensity ?? 1}`;
  let m = tinted.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: opts.roughness ?? 0.85,
      metalness: opts.metalness ?? 0,
      envMapIntensity: opts.envMapIntensity ?? 1,
      flatShading: opts.flat ?? false,
    });
    tinted.set(key, m);
  }
  return m;
}

const tintedGeometry = new Map<string, THREE.BufferGeometry>();

/** A copy of a geometry with every vertex painted one colour, cached by key. */
function tintGeometry(key: string, color: string, make: () => THREE.BufferGeometry) {
  const k = `${key}|${color}`;
  let g = tintedGeometry.get(k);
  if (!g) {
    g = placePiece({ geometry: make(), color, position: [0, 0, 0] });
    tintedGeometry.set(k, g);
  }
  return g;
}

/** Plain-coloured, opaque, non-glowing looks can share one material and carry their colour in the vertices. */
function plain(f: Finish) {
  return !f.surface && !f.emissive && (f.opacity === undefined || f.opacity >= 1) && !f.doubleSided;
}

const figures = new Map<string, THREE.BufferGeometry>();

/** The one material every figure shares; the colours live in the vertices. */
function personMaterial() {
  return tintMaterial({ roughness: 0.8 });
}

/**
 * One merged geometry for a figure: body, clothes, hands and shoes in a single
 * draw call. The world has two dozen people, so this keeps the frame cheap
 * while giving each of them more parts than before.
 */
function personGeometry(role: PersonRole, shirtColor: string, skinColor: string, hairColor: string, seated: boolean) {
  const key = `${role}|${shirtColor}|${skinColor}|${hairColor}|${seated ? 1 : 0}`;
  const hit = figures.get(key);
  if (hit) return hit;
  const s = ROLE_STYLE[role];
  const legH = seated ? 0.28 : 0.5;
  const bodyY = legH + 0.36;
  const headY = bodyY + 0.55;
  const headR = 0.155;
  const shoes = s.shoes ?? "#1c1c1c";
  const pieces: Piece[] = [];
  const add = (geometry: THREE.BufferGeometry, color: string, position: V3, rotation?: V3, scale?: V3) =>
    pieces.push({ geometry, color, position, rotation, scale });

  for (const x of [-0.09, 0.09]) {
    if (seated) {
      // thigh forward, shin down to the floor, shoe
      add(new THREE.CapsuleGeometry(0.075, 0.26, 4, 10), s.pants, [x, legH - 0.02, 0.16], [Math.PI / 2, 0, 0]);
      add(new THREE.CylinderGeometry(0.06, 0.07, legH + 0.2, 10), s.pants, [x, legH / 2 - 0.12, 0.3]);
      add(new THREE.BoxGeometry(0.11, 0.06, 0.2), shoes, [x, -0.19, 0.34]);
    } else {
      add(new THREE.CylinderGeometry(0.07, 0.08, legH, 10), s.pants, [x, legH / 2 + 0.02, 0]);
      add(new THREE.BoxGeometry(0.11, 0.06, 0.2), shoes, [x, 0.03, 0.03]);
    }
  }
  // torso: a little wider than deep, with a belt where it meets the trousers
  add(new THREE.CapsuleGeometry(0.2, 0.3, 6, 16), shirtColor, [0, bodyY - 0.04, 0], undefined, [1.08, 1, 0.8]);
  add(new THREE.CylinderGeometry(0.205, 0.205, 0.05, 16), "#2a2622", [0, legH + 0.01, 0], undefined, [1.08, 1, 0.8]);
  // neck and collar
  add(new THREE.CylinderGeometry(0.06, 0.07, 0.13, 12), skinColor, [0, bodyY + 0.345, 0]);
  add(new THREE.CylinderGeometry(0.1, 0.13, 0.05, 16), shirtColor, [0, bodyY + 0.31, 0]);
  if (s.apron) {
    add(new THREE.BoxGeometry(0.3, 0.5, 0.03), s.apron, [0, bodyY - 0.1, 0.165]);
    add(new THREE.BoxGeometry(0.18, 0.12, 0.03), s.apron, [0, bodyY + 0.12, 0.13]);
    for (const x of [-0.08, 0.08]) add(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), s.apron, [x, bodyY + 0.24, 0.06], [0.9, 0, 0]);
  }
  // arms with hands
  for (const side of [-1, 1]) {
    const rot: V3 = [0.5, 0, -0.25 * side];
    const arm = new THREE.CapsuleGeometry(0.06, 0.3, 4, 10);
    const hand = new THREE.SphereGeometry(0.055, 12, 10).translate(0, -0.22, 0);
    add(arm, shirtColor, [0.27 * side, bodyY + 0.02, 0.05], rot);
    add(hand, skinColor, [0.27 * side, bodyY + 0.02, 0.05], rot);
  }
  // head and ears
  add(new THREE.SphereGeometry(headR, 24, 18), skinColor, [0, headY, 0], undefined, [1, 1.1, 1]);
  for (const side of [-1, 1]) add(new THREE.SphereGeometry(0.035, 8, 6), skinColor, [0.16 * side, headY - 0.01, 0]);
  // hair or chef's toque
  if (s.hat) {
    add(new THREE.CylinderGeometry(0.17, 0.165, 0.1, 18), "#ffffff", [0, headY + 0.17, 0]);
    add(new THREE.SphereGeometry(0.19, 18, 14), "#ffffff", [0, headY + 0.3, 0], undefined, [1, 0.8, 1]);
  } else {
    add(new THREE.SphereGeometry(headR + 0.012, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), hairColor, [0, headY + 0.06, -0.015], undefined, [1.02, 0.95, 1.06]);
  }
  const merged = mergePieces(pieces);
  figures.set(key, merged);
  return merged;
}

/**
 * A faceless figure with real proportions: neck and shoulders, hands at the
 * ends of the sleeves, a belt, shoes, and a proper seated pose with knees
 * forward. Its overall height and the hand position are unchanged so the
 * story's handhelds, plates and labels still line up.
 */
export function Person({
  position,
  rotation = 0,
  role = "customer",
  shirt,
  skin = 0,
  hair = 0,
  seated = false,
  scale = 1,
  children,
}: {
  position: V3;
  rotation?: number;
  role?: PersonRole;
  shirt?: string;
  skin?: number;
  hair?: number;
  seated?: boolean;
  scale?: number;
  children?: React.ReactNode;
}) {
  const shirtColor = shirt ?? ROLE_STYLE[role].shirt;
  const skinColor = C.skin[skin % C.skin.length];
  const hairColor = C.hair[hair % C.hair.length];
  const geometry = useMemo(
    () => personGeometry(role, shirtColor, skinColor, hairColor, seated),
    [role, shirtColor, skinColor, hairColor, seated],
  );
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh geometry={geometry} material={personMaterial()} castShadow receiveShadow />
      {children}
    </group>
  );
}

/** Small handheld object positioned relative to a Person group. */
export function Handheld({
  color = C.ink,
  screen = C.screen,
  glow = 0,
  position = [0.3, 1.05, 0.28],
  size = [0.12, 0.2, 0.02],
}: {
  color?: string;
  screen?: string;
  glow?: number;
  position?: V3;
  size?: V3;
}) {
  const accent = ACCENT;
  const body = useMemo(() => boxGeometry(size, Math.min(0.012, size[2] * 0.45), 2), [size]);
  const shell = useMemo(() => finish({ color, roughness: 0.35, metalness: 0.4 }), [color]);
  return (
    <group position={position} rotation={[-0.6, 0, 0]}>
      <mesh castShadow geometry={body} material={shell} />
      <mesh position={[0, 0, size[2] / 2 + 0.002]}>
        <planeGeometry args={[size[0] * 0.86, size[1] * 0.9]} />
        <meshStandardMaterial
          color={screen}
          emissive={accent.path}
          emissiveIntensity={glow}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

/* ---------- Furniture ---------- */

export function Table({
  position,
  round = true,
  color = C.woodLight,
  r = 0.55,
}: {
  position: V3;
  round?: boolean;
  color?: string;
  r?: number;
}) {
  const top = useMemo(() => finish({ color, roughness: 0.45, surface: "planks" }), [color]);
  const edge = useMemo(() => finish({ color, roughness: 0.5 }), [color]);
  const metal = useMemo(() => finish({ color: "#2a2d33", roughness: 0.35, metalness: 0.7 }), []);
  return (
    <group position={position}>
      {round ? (
        <>
          <mesh position={[0, 0.72, 0]} castShadow receiveShadow material={top}>
            <cylinderGeometry args={[r - 0.015, r - 0.015, 0.05, 36]} />
          </mesh>
          {/* softened rim */}
          <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow material={edge}>
            <torusGeometry args={[r - 0.02, 0.025, 8, 36]} />
          </mesh>
        </>
      ) : (
        <Box size={[r * 2, 0.05, r * 1.4]} position={[0, 0.72, 0]} color={color} roughness={0.45} surface="planks" />
      )}
      <mesh position={[0, 0.36, 0]} castShadow material={metal}>
        <cylinderGeometry args={[0.035, 0.045, 0.7, 14]} />
      </mesh>
      <mesh position={[0, 0.015, 0]} castShadow material={metal}>
        <cylinderGeometry args={[0.22, 0.28, 0.03, 28]} />
      </mesh>
    </group>
  );
}

export function Chair({
  position,
  rotation = 0,
  color = C.woodDark,
}: {
  position: V3;
  rotation?: number;
  color?: string;
}) {
  const metal = useMemo(() => finish({ color: "#2a2d33", roughness: 0.4, metalness: 0.6 }), []);
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[0.42, 0.04, 0.42]} position={[0, 0.45, 0]} color={color} roughness={0.5} radius={0.015} />
      {/* back rest: a gently tilted panel on two uprights */}
      <group position={[0, 0.47, -0.19]} rotation={[-0.1, 0, 0]}>
        <Box size={[0.4, 0.2, 0.03]} position={[0, 0.34, 0]} color={color} roughness={0.5} radius={0.012} />
        {[-0.17, 0.17].map((x) => (
          <mesh key={x} position={[x, 0.22, 0]} castShadow material={metal}>
            <cylinderGeometry args={[0.014, 0.016, 0.44, 8]} />
          </mesh>
        ))}
      </group>
      {[
        [-0.17, -0.17],
        [0.17, -0.17],
        [-0.17, 0.17],
        [0.17, 0.17],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow material={metal}>
          <cylinderGeometry args={[0.016, 0.022, 0.44, 8]} />
        </mesh>
      ))}
    </group>
  );
}

export function Plant(props: { position: V3; scale?: number; pot?: string; leaf?: string }) {
  return <LeafyPlant {...props} />;
}

export function Tree(props: { position: V3; scale?: number; leaf?: string }) {
  return <LeafyTree {...props} />;
}

export function Umbrella({ position, color = C.yellow }: { position: V3; color?: string }) {
  const canvas = useMemo(() => finish({ color, roughness: 0.9, surface: "fabric", doubleSided: true }), [color]);
  const metal = useMemo(() => finish({ color: "#2a2d33", roughness: 0.4, metalness: 0.6 }), []);
  const ribs = 8;
  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow material={metal}>
        <cylinderGeometry args={[0.025, 0.03, 2.4, 12]} />
      </mesh>
      <mesh position={[0, 2.45, 0]} castShadow material={canvas}>
        <coneGeometry args={[1.25, 0.45, ribs]} />
      </mesh>
      {/* ribs from the crown to each corner of the canopy, and a finial on top */}
      {Array.from({ length: ribs }, (_, i) => {
        // The cone's ridges sit at multiples of 45 degrees; a rib runs down each one.
        const a = (i / ribs) * Math.PI * 2;
        const x = Math.cos(a) * 0.625;
        const z = Math.sin(a) * 0.625;
        const tilt = Math.atan2(1.25, 0.45);
        return (
          <mesh
            key={i}
            position={[x, 2.45, z]}
            rotation={[0, -a, tilt]}
            material={metal}
          >
            <cylinderGeometry args={[0.008, 0.008, 1.3, 5]} />
          </mesh>
        );
      })}
      <mesh position={[0, 2.72, 0]} material={metal}>
        <sphereGeometry args={[0.04, 10, 8]} />
      </mesh>
    </group>
  );
}
