"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { buildPath, type WorldLayout } from "./layout";
import { story, within } from "./storyState";
import { smoothstep } from "../progressStore";
import { C } from "./palette";

const TUBE_SEGMENTS = 700;
const RADIAL = 8;
const DOTS = 520;
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();

/**
 * The orange connector, revealed stage by stage and always drawn on top.
 *  - compact world: a solid tube with a soft halo (variant 01)
 *  - extended world: a narrow dotted line along orthogonal legs (variant 02)
 */
export function Pathway({ world, dotted = false }: { world: WorldLayout; dotted?: boolean }) {
  const { curve, stageEnd } = useMemo(() => buildPath(world), [world]);
  const litGeom = useMemo(
    () => (dotted ? null : new THREE.TubeGeometry(curve, TUBE_SEGMENTS, 0.08, RADIAL, false)),
    [curve, dotted],
  );
  const haloGeom = useMemo(
    () => (dotted ? null : new THREE.TubeGeometry(curve, TUBE_SEGMENTS, 0.17, RADIAL, false)),
    [curve, dotted],
  );
  const dots = useRef<THREE.InstancedMesh>(null);
  const head = useRef<THREE.Mesh>(null);
  const headGlow = useRef<THREE.Mesh>(null);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const hub = useRef<THREE.Group>(null);
  const hubLight = useRef<THREE.PointLight>(null);
  const rays = useRef<THREE.Group>(null);

  // Place every dot once; reveal is just the instance count.
  useEffect(() => {
    const m = dots.current;
    if (!m) return;
    for (let i = 0; i < DOTS; i++) {
      curve.getPointAt(i / (DOTS - 1), _p);
      _m.makeTranslation(_p.x, _p.y, _p.z);
      m.setMatrixAt(i, _m);
    }
    m.instanceMatrix.needsUpdate = true;
    m.count = 0;
  }, [curve]);

  const rayDefs = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    const hubV = new THREE.Vector3(...world.hub);
    return Object.values(world.zones).map((z) => {
      const target = new THREE.Vector3(z.center[0], 0.6, z.center[2]);
      const dir = target.clone().sub(hubV);
      const len = dir.length();
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
      return { len, q };
    });
  }, [world]);

  useFrame(() => {
    const s = story.stage;
    let u = 0;
    if (s >= 0) {
      const prev = s > 0 ? stageEnd[s - 1] : 0;
      u = prev + (stageEnd[s] - prev) * smoothstep(0.04, 0.82, story.f);
    }
    if (litGeom && haloGeom) {
      const count = Math.floor(u * TUBE_SEGMENTS) * RADIAL * 6;
      litGeom.setDrawRange(0, count);
      haloGeom.setDrawRange(0, count);
    }
    if (dots.current) dots.current.count = Math.floor(u * DOTS);

    const showHead = u > 0.002 && u < 0.998 ? 1 : 0;
    if (head.current) {
      const p = curve.getPointAt(Math.min(u, 0.999));
      head.current.position.copy(p);
      head.current.scale.setScalar(Math.max(showHead, 0.001));
      if (headGlow.current) {
        headGlow.current.position.copy(p);
        const pulse = story.reducedMotion ? 1 : 1 + Math.sin(story.time * 5) * 0.25;
        headGlow.current.scale.setScalar(Math.max(showHead * pulse, 0.001));
      }
    }

    // Running pulses: along the revealed line (flow) or once everything is connected
    const eco = within(6, 0.6, 0.9);
    pulses.current.forEach((m, i) => {
      if (!m) return;
      const cycle = story.reducedMotion ? i / 3 : (story.time * 0.07 + i / 3) % 1;
      const k = story.flow ? cycle * Math.min(u, 0.999) : cycle;
      const vis = story.flow ? (u > 0.05 ? 1 : 0) : eco;
      m.position.copy(curve.getPointAt(k));
      m.scale.setScalar(Math.max(vis, 0.001));
    });

    // Hub cube and rays
    const hubS = within(6, 0.42, 0.72);
    if (hub.current) {
      hub.current.scale.setScalar(Math.max(hubS, 0.001));
      hub.current.rotation.y = story.reducedMotion ? 0.6 : story.time * 0.5;
      hub.current.position.y = world.hub[1] + (story.reducedMotion ? 0 : Math.sin(story.time * 1.4) * 0.12);
    }
    if (hubLight.current) hubLight.current.intensity = hubS * 14;
    if (rays.current) {
      const r = within(6, 0.68, 1.0);
      rays.current.children.forEach((g) => {
        g.scale.set(1, Math.max(r, 0.001), 1);
      });
    }
  });

  const dotR = 0.055;
  const headR = dotted ? 0.11 : 0.16;

  return (
    <group>
      {litGeom && haloGeom && (
        <>
          <mesh geometry={haloGeom} renderOrder={10}>
            <meshBasicMaterial color={C.orange} transparent opacity={0.22} toneMapped={false} depthTest={false} depthWrite={false} />
          </mesh>
          <mesh geometry={litGeom} renderOrder={11}>
            <meshBasicMaterial color={C.orange} toneMapped={false} depthTest={false} depthWrite={false} />
          </mesh>
        </>
      )}
      {dotted && (
        <instancedMesh ref={dots} args={[undefined, undefined, DOTS]} renderOrder={11} frustumCulled={false}>
          <sphereGeometry args={[dotR, 10, 8]} />
          <meshBasicMaterial color={C.orange} toneMapped={false} depthTest={false} depthWrite={false} />
        </instancedMesh>
      )}
      <mesh ref={head} renderOrder={13}>
        <sphereGeometry args={[headR, 16, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} depthTest={false} />
      </mesh>
      <mesh ref={headGlow} renderOrder={12}>
        <sphereGeometry args={[headR * 1.9, 16, 12]} />
        <meshBasicMaterial color={C.orange} transparent opacity={0.35} toneMapped={false} depthTest={false} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            pulses.current[i] = el;
          }}
          renderOrder={13}
        >
          <sphereGeometry args={[dotted ? 0.09 : 0.15, 14, 10]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} depthTest={false} />
        </mesh>
      ))}

      {/* The ShopCube hub */}
      <group ref={hub} position={world.hub}>
        <RoundedBox args={[1.1, 1.1, 1.1]} radius={0.16} smoothness={4} castShadow>
          <meshStandardMaterial color={C.orange} emissive={C.orange} emissiveIntensity={0.35} roughness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.08} smoothness={3} position={[0, 0, 0]}>
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </RoundedBox>
      </group>
      <pointLight ref={hubLight} position={[world.hub[0], world.hub[1] - 0.6, world.hub[2]]} color="#ff7a3d" intensity={0} distance={16} decay={2} />

      {/* Rays from the hub to every zone */}
      <group ref={rays} position={world.hub}>
        {rayDefs.map((r, i) => (
          <group key={i} quaternion={r.q} scale={[1, 0.001, 1]}>
            <mesh position={[0, r.len / 2, 0]} renderOrder={9}>
              <cylinderGeometry args={[dotted ? 0.018 : 0.03, dotted ? 0.018 : 0.03, r.len, 6]} />
              <meshBasicMaterial color={C.orange} transparent opacity={0.7} toneMapped={false} depthTest={false} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
