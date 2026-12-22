"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { WorldLayout } from "./layout";
import { weightOf, within, finale } from "./storyState";

type ZoneKey = keyof WorldLayout["zones"];

const ACTIVITY: Record<ZoneKey, () => number> = {
  entrance: () => Math.max(weightOf(0) * (1 - within(0, 0.8, 1) * 0.5), finale()),
  counter: () => Math.max(within(0, 0.72, 0.9) * weightOf(0), weightOf(1), weightOf(4) * 0.8, finale()),
  dining: () => Math.max(within(1, 0.4, 0.6) * weightOf(1), within(3, 0.5, 0.7) * weightOf(3), weightOf(4) * 0.7, finale()),
  kitchen: () => Math.max(within(1, 0.85, 1) * weightOf(1) * 0.5, weightOf(2), weightOf(4) * 0.8, finale()),
  payments: () => Math.max(weightOf(3), finale()),
  manager: () => Math.max(weightOf(4), finale()),
  office: () => Math.max(weightOf(5), weightOf(6), finale()),
};

function ZoneHighlight({ zone, world }: { zone: ZoneKey; world: WorldLayout }) {
  const { center } = world.zones[zone];
  const light = useRef<THREE.PointLight>(null);
  const getActivity = ACTIVITY[zone];

  useFrame(() => {
    if (light.current) light.current.intensity = getActivity() * 9;
  });

  return <pointLight ref={light} position={[center[0], 3.63, center[2]]} color="#ffb98a" intensity={0} distance={9} decay={2} />;
}

/** A warm light over whichever zone the story is on. */
export function Highlights({ world }: { world: WorldLayout }) {
  return (
    <group>
      {(Object.keys(world.zones) as ZoneKey[]).map((z) => (
        <ZoneHighlight key={z} zone={z} world={world} />
      ))}
    </group>
  );
}
