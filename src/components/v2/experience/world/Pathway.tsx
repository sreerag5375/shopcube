"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildPath, type WorldLayout } from "./layout";
import { inFinale, story } from "./storyState";
import { smoothstep } from "../progressStore";
import { ACCENT } from "@/components/theme/accent";
import { LogoCube, LogoIcon } from "./LogoCube";

const DOTS = 520;
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();

/** The last stage: a short hop from the owner's desk to the wall screen. */
const SCREEN_STAGE = 6;
/** The hub in the finale: the purple cube with the icon on its sides, or the icon on its own. */
const HUB_STYLE: "cube" | "icon" = "icon";
/** Where the rays leave the hub, so they never cover the logo. */
const RAY_START = HUB_STYLE === "icon" ? 1.75 : 1.1;

/**
 * The orange connector: a narrow dotted line, revealed stage by stage and drawn
 * on top. In the finale it hands over to the cube, whose solid lines to
 * every part of the business become the only connector on screen.
 */
export function Pathway({ world }: { world: WorldLayout }) {
  const accent = ACCENT;
  const { curve, stageEnd } = useMemo(() => buildPath(world), [world]);
  const dots = useRef<THREE.InstancedMesh>(null);
  const head = useRef<THREE.Mesh>(null);
  const headGlow = useRef<THREE.Mesh>(null);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const hub = useRef<THREE.Group>(null);
  const hubLight = useRef<THREE.PointLight>(null);
  const rays = useRef<THREE.Group>(null);
  const beads = useRef<(THREE.Mesh | null)[]>([]);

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
      // the hop to the screen is short, so it lands early and the camera can settle on it
      u = prev + (stageEnd[s] - prev) * smoothstep(0.04, s === SCREEN_STAGE ? 0.36 : 0.82, story.f);
    }
    // the finale: the path rises from the screen to the cube
    if (story.end > 0) u = stageEnd[SCREEN_STAGE] + (1 - stageEnd[SCREEN_STAGE]) * inFinale(0.04, 0.34);
    // once every line has reached its end, the dotted path fades away
    const handover = inFinale(0.6, 0.78);
    const dotted = 1 - handover;
    if (dots.current) {
      dots.current.count = Math.floor(u * DOTS);
      dots.current.visible = dotted > 0.01;
      (dots.current.material as THREE.MeshBasicMaterial).opacity = dotted;
    }

    const showHead = u > 0.002 && u < 0.998 ? dotted : 0;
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

    // Running pulses travel along the revealed line
    pulses.current.forEach((m, i) => {
      if (!m) return;
      const cycle = story.reducedMotion ? i / 3 : (story.time * 0.07 + i / 3) % 1;
      const k = cycle * Math.min(u, 0.999);
      const vis = u > 0.05 ? dotted : 0;
      m.position.copy(curve.getPointAt(k));
      m.scale.setScalar(Math.max(vis, 0.001));
    });

    // Hub cube and rays
    const hubS = inFinale(0.2, 0.4);
    if (hub.current) {
      hub.current.scale.setScalar(Math.max(hubS, 0.001));
      if (HUB_STYLE === "cube") hub.current.rotation.y = story.reducedMotion ? 0.6 : story.time * 0.5;
      hub.current.position.y = world.hub[1] + (story.reducedMotion ? 0 : Math.sin(story.time * 1.4) * 0.12);
    }
    if (hubLight.current) hubLight.current.intensity = hubS * 14;
    if (rays.current) {
      const n = rays.current.children.length;
      rays.current.children.forEach((g, i) => {
        // the lines leave the cube one after another
        const from = 0.36 + (i / n) * 0.1;
        const r = inFinale(from, from + 0.14);
        const [line, node] = g.children;
        const thick = 1 + handover * 0.27;
        line.scale.set(thick, Math.max(r, 0.001), thick);
        const arrived = smoothstep(0.85, 1, r);
        const beat = story.reducedMotion ? 1 : 1 + Math.sin(story.time * 3 - i * 0.7) * 0.14 * handover;
        node.scale.setScalar(Math.max(arrived * beat, 0.001));
        const bead = beads.current[i];
        if (bead) {
          const k = story.reducedMotion ? 0.5 : (story.time * 0.32 + i / n) % 1;
          bead.position.y = RAY_START + (rayDefs[i].len - RAY_START) * k;
          bead.scale.setScalar(Math.max(handover * Math.sin(Math.PI * k), 0.001));
        }
      });
    }
  });

  const dotR = 0.054;
  const headR = 0.104;

  return (
    <group>
      <instancedMesh ref={dots} args={[undefined, undefined, DOTS]} renderOrder={11} frustumCulled={false}>
          <sphereGeometry args={[dotR, 10, 8]} />
        <meshBasicMaterial color={accent.path} transparent toneMapped={false} depthTest={false} depthWrite={false} />
      </instancedMesh>
      <mesh ref={head} renderOrder={13}>
        <sphereGeometry args={[headR, 16, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} depthTest={false} />
      </mesh>
      <mesh ref={headGlow} renderOrder={12}>
        <sphereGeometry args={[headR * 1.9, 16, 12]} />
        <meshBasicMaterial color={accent.path} transparent opacity={0.45} toneMapped={false} depthTest={false} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            pulses.current[i] = el;
          }}
          renderOrder={13}
        >
          <sphereGeometry args={[0.077, 14, 10]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} depthTest={false} />
        </mesh>
      ))}

      {/* The ShopCube hub, with the icon on its sides */}
      <group ref={hub} position={world.hub}>
        {HUB_STYLE === "icon" ? <LogoIcon /> : <LogoCube />}
      </group>
      <pointLight ref={hubLight} position={[world.hub[0], world.hub[1] - 0.6, world.hub[2]]} color={accent.hub} intensity={0} distance={16} decay={2} />

      {/* Rays from the hub to every zone */}
      <group ref={rays} position={world.hub}>
        {rayDefs.map((r, i) => (
          <group key={i} quaternion={r.q}>
            <group scale={[1, 0.001, 1]}>
              <mesh position={[0, (r.len + RAY_START) / 2, 0]} renderOrder={14}>
                <cylinderGeometry args={[0.03, 0.03, r.len - RAY_START, 8]} />
                <meshBasicMaterial color={accent.path} transparent toneMapped={false} depthTest={false} depthWrite={false} />
              </mesh>
            </group>
            {/* where the line lands */}
            <group position={[0, r.len, 0]} scale={0.001}>
              <mesh renderOrder={15}>
                <sphereGeometry args={[0.26, 20, 14]} />
                <meshBasicMaterial color={accent.node} transparent toneMapped={false} depthTest={false} depthWrite={false} />
              </mesh>
              <mesh renderOrder={16}>
                <sphereGeometry args={[0.12, 16, 12]} />
                <meshBasicMaterial color="#ffffff" transparent toneMapped={false} depthTest={false} depthWrite={false} />
              </mesh>
            </group>
            {/* data on its way along the line */}
            <mesh
              ref={(el) => {
                beads.current[i] = el;
              }}
              scale={0.001}
              renderOrder={16}
            >
              <sphereGeometry args={[0.12, 14, 10]} />
              <meshBasicMaterial color="#ffffff" transparent toneMapped={false} depthTest={false} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
