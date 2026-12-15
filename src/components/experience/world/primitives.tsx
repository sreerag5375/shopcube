"use client";

import * as THREE from "three";
import { useContext } from "react";
import { C } from "./palette";
import { DetailContext } from "./detail";
import { LeafyPlant, LeafyTree } from "./Foliage";

type V3 = [number, number, number];

/** A simple shaded box. */
export function Box({
  size,
  position,
  color,
  rotation,
  castShadow = true,
  receiveShadow = true,
  emissive,
  emissiveIntensity = 0,
  roughness = 0.85,
  metalness = 0,
  opacity,
}: {
  size: V3;
  position: V3;
  color: string;
  rotation?: V3;
  castShadow?: boolean;
  receiveShadow?: boolean;
  emissive?: string;
  emissiveIntensity?: number;
  roughness?: number;
  metalness?: number;
  opacity?: number;
}) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissiveIntensity}
        transparent={opacity !== undefined}
        opacity={opacity ?? 1}
      />
    </mesh>
  );
}

export function Cyl({
  r,
  h,
  position,
  color,
  rTop,
  segments = 20,
  castShadow = true,
}: {
  r: number;
  h: number;
  position: V3;
  color: string;
  rTop?: number;
  segments?: number;
  castShadow?: boolean;
}) {
  return (
    <mesh position={position} castShadow={castShadow} receiveShadow>
      <cylinderGeometry args={[rTop ?? r, r, h, segments]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}

export function Ball({
  r,
  position,
  color,
  castShadow = true,
}: {
  r: number;
  position: V3;
  color: string;
  castShadow?: boolean;
}) {
  return (
    <mesh position={position} castShadow={castShadow} receiveShadow>
      <sphereGeometry args={[r, 18, 14]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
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
  { shirt: string; pants: string; apron?: string; hat?: boolean; cap?: string }
> = {
  customer: { shirt: C.shirt[0], pants: "#3b4a6b" },
  cashier: { shirt: "#f3efe6", pants: "#2f3448", apron: C.navy },
  waiter: { shirt: "#f3efe6", pants: "#1c1c1c", apron: "#1c1c1c" },
  chef: { shirt: "#ffffff", pants: "#2f3448", apron: "#d9d4ca", hat: true },
  manager: { shirt: C.teal, pants: "#2f3448" },
  owner: { shirt: C.olive, pants: "#3b3b3b" },
};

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
  const s = ROLE_STYLE[role];
  const shirtColor = shirt ?? s.shirt;
  const skinColor = C.skin[skin % C.skin.length];
  const hairColor = C.hair[hair % C.hair.length];
  const legH = seated ? 0.28 : 0.5;
  const bodyY = legH + 0.36;
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      {/* legs */}
      <mesh position={[-0.09, legH / 2, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.08, legH, 10]} />
        <meshStandardMaterial color={s.pants} roughness={0.9} />
      </mesh>
      <mesh position={[0.09, legH / 2, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.08, legH, 10]} />
        <meshStandardMaterial color={s.pants} roughness={0.9} />
      </mesh>
      {/* torso */}
      <mesh position={[0, bodyY, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.42, 6, 14]} />
        <meshStandardMaterial color={shirtColor} roughness={0.9} />
      </mesh>
      {s.apron && (
        <mesh position={[0, bodyY - 0.1, 0.16]} castShadow>
          <boxGeometry args={[0.3, 0.5, 0.06]} />
          <meshStandardMaterial color={s.apron} roughness={0.9} />
        </mesh>
      )}
      {/* arms */}
      <mesh position={[-0.27, bodyY + 0.02, 0.05]} rotation={[0.5, 0, 0.25]} castShadow>
        <capsuleGeometry args={[0.06, 0.34, 4, 10]} />
        <meshStandardMaterial color={shirtColor} roughness={0.9} />
      </mesh>
      <mesh position={[0.27, bodyY + 0.02, 0.05]} rotation={[0.5, 0, -0.25]} castShadow>
        <capsuleGeometry args={[0.06, 0.34, 4, 10]} />
        <meshStandardMaterial color={shirtColor} roughness={0.9} />
      </mesh>
      {/* head */}
      <mesh position={[0, bodyY + 0.52, 0]} castShadow>
        <sphereGeometry args={[0.19, 18, 14]} />
        <meshStandardMaterial color={skinColor} roughness={0.9} />
      </mesh>
      {/* hair / hat */}
      {s.hat ? (
        <mesh position={[0, bodyY + 0.78, 0]} castShadow>
          <cylinderGeometry args={[0.19, 0.16, 0.26, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.95} />
        </mesh>
      ) : (
        <mesh position={[0, bodyY + 0.6, -0.02]} castShadow>
          <sphereGeometry args={[0.2, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={hairColor} roughness={0.95} />
        </mesh>
      )}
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
  return (
    <group position={position} rotation={[-0.6, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, size[2] / 2 + 0.002]}>
        <planeGeometry args={[size[0] * 0.82, size[1] * 0.86]} />
        <meshStandardMaterial
          color={screen}
          emissive={C.orange}
          emissiveIntensity={glow}
          roughness={0.4}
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
  return (
    <group position={position}>
      {round ? (
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[r, r, 0.06, 28]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
      ) : (
        <Box size={[r * 2, 0.06, r * 1.4]} position={[0, 0.72, 0]} color={color} />
      )}
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.7, 10]} />
        <meshStandardMaterial color={C.ink} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.28, 0.04, 20]} />
        <meshStandardMaterial color={C.ink} roughness={0.7} />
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
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[0.42, 0.05, 0.42]} position={[0, 0.45, 0]} color={color} />
      <Box size={[0.42, 0.42, 0.05]} position={[0, 0.68, -0.19]} color={color} />
      {[
        [-0.17, -0.17],
        [0.17, -0.17],
        [-0.17, 0.17],
        [0.17, 0.17],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.44, 8]} />
          <meshStandardMaterial color={C.ink} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export function Plant({
  position,
  scale = 1,
  pot = C.terracotta,
  leaf = C.green,
}: {
  position: V3;
  scale?: number;
  pot?: string;
  leaf?: string;
}) {
  const detailed = useContext(DetailContext);
  if (detailed) return <LeafyPlant position={position} scale={scale} pot={pot} leaf={leaf} />;
  return (
    <group position={position} scale={scale}>
      <Cyl r={0.2} rTop={0.24} h={0.34} position={[0, 0.17, 0]} color={pot} />
      <Ball r={0.3} position={[0, 0.55, 0]} color={leaf} />
      <Ball r={0.22} position={[0.18, 0.72, 0.1]} color={C.greenDark} />
      <Ball r={0.2} position={[-0.16, 0.7, -0.08]} color={leaf} />
    </group>
  );
}

export function Tree({
  position,
  scale = 1,
  leaf = C.green,
}: {
  position: V3;
  scale?: number;
  leaf?: string;
}) {
  const detailed = useContext(DetailContext);
  if (detailed) return <LeafyTree position={position} scale={scale} leaf={leaf} />;
  return (
    <group position={position} scale={scale}>
      <Cyl r={0.14} rTop={0.11} h={1.4} position={[0, 0.7, 0]} color={C.woodDark} />
      <Ball r={0.85} position={[0, 1.85, 0]} color={leaf} />
      <Ball r={0.6} position={[0.5, 2.25, 0.2]} color={C.greenDark} />
      <Ball r={0.55} position={[-0.5, 2.15, -0.2]} color={leaf} />
      <Ball r={0.5} position={[0.1, 2.6, -0.3]} color={C.olive} />
    </group>
  );
}

export function Umbrella({ position, color = C.yellow }: { position: V3; color?: string }) {
  return (
    <group position={position}>
      <Cyl r={0.03} h={2.4} position={[0, 1.2, 0]} color={C.ink} />
      <mesh position={[0, 2.45, 0]} castShadow>
        <coneGeometry args={[1.25, 0.45, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

