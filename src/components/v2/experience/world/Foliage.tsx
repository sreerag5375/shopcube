"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type V3 = [number, number, number];

const BARK = "#7a5235";
const BARK_DARK = "#5e3d26";

/* ---------- shared geometry ---------- */

let leafGeom: THREE.ShapeGeometry | null = null;
/** A pointed leaf, base at the origin, tip along +Y. */
function getLeafGeom() {
  if (leafGeom) return leafGeom;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.42, 0.18, 0.36, 0.72, 0, 1);
  s.bezierCurveTo(-0.36, 0.72, -0.42, 0.18, 0, 0);
  leafGeom = new THREE.ShapeGeometry(s, 6);
  return leafGeom;
}

/** Deterministic random so every tree keeps its shape between renders. */
function rng(seed: number) {
  let a = Math.floor(seed * 9973) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seedOf = (p: V3) => Math.abs(p[0] * 12.9898 + p[2] * 78.233 + p[1] * 3.17) + 1;

function shade(hex: string, amt: number) {
  return new THREE.Color(hex).offsetHSL(0, 0, amt);
}

const _up = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _side = new THREE.Vector3();
const _norm = new THREE.Vector3();

type LeafInst = { p: THREE.Vector3; tip: THREE.Vector3; roll: number; size: number; color: THREE.Color; faceUp?: boolean };

/** Instanced leaves: one draw call for all the leaves of an object. */
function Leaves({ leaves }: { leaves: LeafInst[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    leaves.forEach((l, i) => {
      const tip = l.tip.clone().normalize();
      if (l.faceUp) {
        // Leaf face turned towards the sky (plants)
        _side.crossVectors(_up, tip);
        if (_side.lengthSq() < 1e-4) _side.set(1, 0, 0);
        _side.normalize();
        _norm.crossVectors(_side, tip).normalize();
        _m.makeBasis(_side, tip, _norm);
        _q.setFromRotationMatrix(_m);
      } else {
        _q.setFromUnitVectors(_up, tip);
        _q.multiply(new THREE.Quaternion().setFromAxisAngle(_up, l.roll));
      }
      _s.setScalar(l.size);
      _m.compose(l.p, _q, _s);
      m.setMatrixAt(i, _m);
      m.setColorAt(i, l.color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [leaves]);
  return (
    <instancedMesh ref={ref} args={[getLeafGeom(), undefined, leaves.length]} receiveShadow>
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.75} />
    </instancedMesh>
  );
}

function Clump({ p, r, color, detail = 1 }: { p: V3; r: number; color: THREE.Color | string; detail?: number }) {
  return (
    <mesh position={p} castShadow receiveShadow>
      <icosahedronGeometry args={[r, detail]} />
      <meshStandardMaterial color={color} flatShading roughness={0.85} />
    </mesh>
  );
}

/* ---------- trees ---------- */

type Bough = { p: THREE.Vector3; dir: THREE.Vector3; len: number; w: number; color: THREE.Color };

let boughGeom: THREE.ConeGeometry | null = null;
function getBoughGeom() {
  if (!boughGeom) {
    // unit cone, base at the origin, tip along +Y
    boughGeom = new THREE.ConeGeometry(0.5, 1, 5, 1);
    boughGeom.translate(0, 0.5, 0);
  }
  return boughGeom;
}

/** Instanced boughs: every branch of a pine in one draw call. */
function Boughs({ items, shadow = true }: { items: Bough[]; shadow?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    items.forEach((b, i) => {
      _q.setFromUnitVectors(_up, b.dir.clone().normalize());
      _s.set(b.w, b.len, b.w * 0.6);
      _m.compose(b.p, _q, _s);
      m.setMatrixAt(i, _m);
      m.setColorAt(i, b.color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[getBoughGeom(), undefined, items.length]} castShadow={shadow} receiveShadow>
      <meshStandardMaterial flatShading roughness={0.9} />
    </instancedMesh>
  );
}

const PINE_GREENS = ["#2f5a36", "#39683a", "#44763f", "#528648"];

/**
 * Every tree is a pine built from whorls of drooping boughs, so the outline is jagged
 * like a real conifer. Size (small / medium / large) and proportions come from the position.
 */
export function LeafyTree({ position, scale = 1 }: { position: V3; scale?: number; leaf?: string }) {
  const seed = seedOf(position);
  const data = useMemo(() => {
    const r = rng(seed + 7);
    const pick = r();
    // small / medium / large
    const size = pick < 0.34 ? 0.55 + r() * 0.15 : pick < 0.72 ? 0.9 + r() * 0.15 : 1.3 + r() * 0.25;
    const tiers = pick < 0.34 ? 6 : pick < 0.72 ? 8 : 10;
    const slim = 0.85 + r() * 0.3;
    const baseY = 0.75;
    const step = 0.36;
    const height = baseY + tiers * step;
    const tint = (r() - 0.5) * 0.04;
    const boughs: Bough[] = [];
    const tips: Bough[] = [];
    const cores: { y: number; rad: number; h: number; c: THREE.Color }[] = [];
    const cones: V3[] = [];
    for (let i = 0; i < tiers; i++) {
      const k = i / (tiers - 1);
      const rad = (1.2 - k * 0.98) * slim;
      const y = baseY + i * step;
      const g = new THREE.Color(PINE_GREENS[Math.min(3, Math.floor(k * 2.6 + r() * 1.3))]).offsetHSL(tint, 0, 0);
      cores.push({ y: y + 0.12, rad: rad * 0.62, h: step * 2.1, c: g.clone().offsetHSL(0, 0, -0.05) });
      const n = Math.max(5, Math.round(6 + rad * 7));
      const off = r() * Math.PI * 2;
      for (let j = 0; j < n; j++) {
        const a = off + (j / n) * Math.PI * 2 + (r() - 0.5) * 0.25;
        const len = rad * (0.85 + r() * 0.3);
        const droop = -0.32 - r() * 0.22 + k * 0.25;
        const dir = new THREE.Vector3(Math.cos(a), droop, Math.sin(a)).normalize();
        const p = new THREE.Vector3(Math.cos(a) * 0.05, y + (r() - 0.5) * 0.08, Math.sin(a) * 0.05);
        const c = g.clone().offsetHSL(0, 0, (r() - 0.5) * 0.06);
        boughs.push({ p, dir, len, w: 0.34 + rad * 0.34, color: c });
        // lighter new growth at the end of each bough
        tips.push({ p: p.clone().addScaledVector(dir, len * 0.72), dir: dir.clone().add(new THREE.Vector3(0, 0.3, 0)), len: len * 0.36, w: 0.16 + rad * 0.1, color: c.clone().offsetHSL(0.01, 0.05, 0.1) });
        if (i > 0 && i < tiers - 2 && r() < 0.07) cones.push([p.x + dir.x * len * 0.6, p.y + dir.y * len * 0.6 - 0.08, p.z + dir.z * len * 0.6]);
      }
    }
    return { size, height, boughs, tips, cores, cones, lean: (r() - 0.5) * 0.06, spin: r() * Math.PI };
  }, [seed]);

  return (
    <group position={position} scale={scale * data.size} rotation={[0, data.spin, data.lean]}>
      {/* root flare, trunk with bark rings */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.3, 0.12, 8]} />
        <meshStandardMaterial color={BARK_DARK} flatShading roughness={1} />
      </mesh>
      <mesh position={[0, data.height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.16, data.height, 8]} />
        <meshStandardMaterial color={BARK} flatShading roughness={0.95} />
      </mesh>
      {[0.28, 0.5].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.158, 0.165, 0.03, 8]} />
          <meshStandardMaterial color={BARK_DARK} flatShading roughness={1} />
        </mesh>
      ))}
      {/* a dead stub low on the trunk */}
      <mesh position={[0.16, 0.6, 0.02]} rotation={[0, 0, -1.1]} castShadow>
        <cylinderGeometry args={[0.015, 0.03, 0.22, 5]} />
        <meshStandardMaterial color={BARK_DARK} flatShading />
      </mesh>
      {/* dense inner mass of each whorl */}
      {data.cores.map((c, i) => (
        <mesh key={i} position={[0, c.y, 0]} castShadow receiveShadow>
          <coneGeometry args={[c.rad, c.h, 8, 1]} />
          <meshStandardMaterial color={c.c} flatShading roughness={0.9} />
        </mesh>
      ))}
      <Boughs items={data.boughs} />
      <Boughs items={data.tips} shadow={false} />
      {/* leader spire */}
      <mesh position={[0, data.height + 0.2, 0]} castShadow>
        <coneGeometry args={[0.1, 0.6, 6, 1]} />
        <meshStandardMaterial color={PINE_GREENS[3]} flatShading />
      </mesh>
      {data.cones.map((c, i) => (
        <mesh key={i} position={c} castShadow>
          <capsuleGeometry args={[0.04, 0.1, 3, 7]} />
          <meshStandardMaterial color="#8a5a34" flatShading roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- potted plants ---------- */

export function LeafyPlant({ position, scale = 1, pot = "#c8684a", leaf = "#79a85b" }: { position: V3; scale?: number; pot?: string; leaf?: string }) {
  const data = useMemo(() => {
    const r = rng(seedOf(position) + 3);
    const palette = [shade(leaf, 0), shade(leaf, -0.07), shade(leaf, 0.08), shade("#4e7a3b", 0.02)];
    const leaves: LeafInst[] = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.4;
      const inner = i % 3 === 0;
      const tilt = inner ? 0.25 + r() * 0.25 : 0.7 + r() * 0.45;
      const tip = new THREE.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt));
      leaves.push({
        p: new THREE.Vector3(Math.cos(a) * 0.05, 0.36 + (inner ? 0.05 : 0), Math.sin(a) * 0.05),
        tip,
        roll: 0,
        size: inner ? 0.55 + r() * 0.2 : 0.45 + r() * 0.2,
        color: palette[Math.floor(r() * palette.length)],
        faceUp: true,
      });
    }
    return { leaves };
  }, [position, leaf]);
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.34, 18]} />
        <meshStandardMaterial color={pot} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.345, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.27, 0.05, 18]} />
        <meshStandardMaterial color={shade(pot, -0.06)} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.23, 0.23, 0.02, 16]} />
        <meshStandardMaterial color="#4a3426" roughness={1} />
      </mesh>
      <Leaves leaves={data.leaves} />
    </group>
  );
}

/* ---------- bushes ---------- */

export function Bush({ position, r = 0.3, color = "#79a85b" }: { position: V3; r?: number; color?: string }) {
  const data = useMemo(() => {
    const rnd = rng(seedOf(position) + 11);
    const palette = [shade(color, 0), shade(color, -0.07), shade(color, 0.07)];
    const clumps = [0, 1, 2].map((i) => ({
      p: [(rnd() - 0.5) * r * 1.4, r * (0.8 + rnd() * 0.3), (rnd() - 0.5) * r * 0.8] as V3,
      r: r * (0.75 + rnd() * 0.3) * (i === 0 ? 1.1 : 1),
      c: palette[i % 3],
    }));
    const leaves: LeafInst[] = [];
    for (let i = 0; i < 26; i++) {
      const c = clumps[Math.floor(rnd() * clumps.length)];
      const dir = new THREE.Vector3(rnd() - 0.5, rnd() * 0.8, rnd() - 0.5).normalize();
      leaves.push({
        p: new THREE.Vector3(...c.p).addScaledVector(dir, c.r * 0.85),
        tip: dir.clone().add(new THREE.Vector3(0, 0.4, 0)),
        roll: rnd() * Math.PI * 2,
        size: r * (0.45 + rnd() * 0.25),
        color: palette[Math.floor(rnd() * 3)],
      });
    }
    return { clumps, leaves };
  }, [position, r, color]);
  return (
    <group position={position}>
      {data.clumps.map((c, i) => (
        <Clump key={i} p={c.p} r={c.r} color={c.c} />
      ))}
      <Leaves leaves={data.leaves} />
    </group>
  );
}
