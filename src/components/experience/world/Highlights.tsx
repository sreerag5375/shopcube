"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { WorldLayout } from "./layout";
import { weightOf, within } from "./storyState";
import { C } from "./palette";

type ZoneKey = keyof WorldLayout["zones"];

const ACTIVITY: Record<ZoneKey, () => number> = {
  entrance: () => Math.max(weightOf(0) * (1 - within(0, 0.8, 1) * 0.5), weightOf(6)),
  counter: () => Math.max(within(0, 0.72, 0.9) * weightOf(0), weightOf(1), weightOf(4) * 0.8, weightOf(6)),
  dining: () => Math.max(within(1, 0.4, 0.6) * weightOf(1), within(3, 0.5, 0.7) * weightOf(3), weightOf(4) * 0.7, weightOf(6)),
  kitchen: () => Math.max(within(1, 0.85, 1) * weightOf(1) * 0.5, weightOf(2), weightOf(4) * 0.8, weightOf(6)),
  payments: () => Math.max(weightOf(3), weightOf(6)),
  manager: () => Math.max(weightOf(4), weightOf(6)),
  office: () => Math.max(weightOf(5), weightOf(6)),
};

function ZoneHighlight({ zone, world, rings }: { zone: ZoneKey; world: WorldLayout; rings: boolean }) {
  const { center, r } = world.zones[zone];
  const ring = useRef<THREE.MeshBasicMaterial>(null);
  const fill = useRef<THREE.MeshBasicMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const getActivity = ACTIVITY[zone];

  useFrame(() => {
    const a = getActivity();
    if (ring.current) ring.current.opacity = a * 0.5;
    if (fill.current) fill.current.opacity = a * 0.05;
    if (light.current) light.current.intensity = a * 9;
  });

  return (
    <group position={[center[0], 0.03, center[2]]}>
      {rings && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
            <ringGeometry args={[r - 0.1, r, 64]} />
            <meshBasicMaterial ref={ring} color={C.orange} transparent opacity={0} toneMapped={false} depthWrite={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
            <circleGeometry args={[r - 0.1, 48]} />
            <meshBasicMaterial ref={fill} color={C.orange} transparent opacity={0} toneMapped={false} depthWrite={false} />
          </mesh>
        </>
      )}
      <pointLight ref={light} position={[0, 3.6, 0]} color="#ffb98a" intensity={0} distance={9} decay={2} />
    </group>
  );
}

/** Warm light (and, in the compact world, an orange floor ring) over whichever zone the story is on. */
export function Highlights({ world, rings = true }: { world: WorldLayout; rings?: boolean }) {
  return (
    <group>
      {(Object.keys(world.zones) as ZoneKey[]).map((z) => (
        <ZoneHighlight key={z} zone={z} world={world} rings={rings} />
      ))}
    </group>
  );
}
