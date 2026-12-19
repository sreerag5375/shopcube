"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAccent } from "@/components/theme/themeStore";
import { C } from "./palette";

type V3 = [number, number, number];

/**
 * A framed screen whose content (order "tickets" or dashboard bars) animates
 * in from the per-frame `getActive()` value, without React re-renders.
 */
export function Screen({
  position,
  rotation = [0, 0, 0],
  w = 0.5,
  h = 0.34,
  bars = 3,
  frame = C.ink,
  dark = false,
  chart = false,
  getActive,
}: {
  position: V3;
  rotation?: V3;
  w?: number;
  h?: number;
  bars?: number;
  frame?: string;
  dark?: boolean;
  chart?: boolean;
  getActive: () => number;
}) {
  const accent = useAccent();
  const rows = useMemo(
    () =>
      Array.from({ length: bars }, (_, i) => {
        const rowH = (h * 0.72) / bars;
        const width = w * 0.78 * (0.45 + ((i * 7) % 5) * 0.11);
        return { y: h * 0.3 - i * rowH, width, rowH };
      }),
    [bars, h, w],
  );
  const cols = useMemo(
    () => Array.from({ length: 7 }, (_, i) => 0.3 + ((i * 5) % 7) * 0.1),
    [],
  );
  const screenMat = useRef<THREE.MeshStandardMaterial>(null);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const colRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(() => {
    const a = getActive();
    if (screenMat.current) screenMat.current.emissiveIntensity = 0.3 + a * 0.45;
    barRefs.current.forEach((m, i) => {
      if (!m) return;
      const local = Math.min(1, Math.max(0, a * 1.6 - i * 0.2));
      m.scale.x = Math.max(local, 0.001);
      m.position.x = -w * 0.39 + (rows[i].width * local) / 2;
    });
    colRefs.current.forEach((m, i) => {
      if (!m) return;
      const local = Math.min(1, Math.max(0, a * 1.4 - i * 0.06));
      m.scale.y = Math.max(local, 0.001);
      m.position.y = -h * 0.36 + (cols[i] * h * 0.6 * local) / 2;
    });
  });

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[w + 0.05, h + 0.05, 0.03]} />
        <meshStandardMaterial color={frame} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          ref={screenMat}
          color={dark ? C.screenDark : C.screen}
          emissive={dark ? "#1b2a44" : "#ffffff"}
          emissiveIntensity={0.3}
          roughness={0.35}
        />
      </mesh>
      {!chart &&
        rows.map((r, i) => (
          <mesh
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            position={[-w * 0.39, r.y, 0.022]}
          >
            <planeGeometry args={[r.width, r.rowH * 0.42]} />
            <meshStandardMaterial
              color={i === 0 ? accent.path : dark ? "#6f8fd1" : "#c9c4ba"}
              emissive={i === 0 ? accent.path : "#000000"}
              emissiveIntensity={i === 0 ? 0.7 : 0}
              toneMapped={false}
            />
          </mesh>
        ))}
      {chart &&
        cols.map((cH, i) => {
          const colW = (w * 0.8) / 7;
          const x = -w * 0.4 + colW * i + colW / 2;
          return (
            <mesh
              key={i}
              ref={(el) => {
                colRefs.current[i] = el;
              }}
              position={[x, -h * 0.36, 0.022]}
            >
              <planeGeometry args={[colW * 0.62, cH * h * 0.6]} />
              <meshStandardMaterial
                color={i === 5 ? accent.path : "#6f8fd1"}
                emissive={i === 5 ? accent.path : "#2f4f9a"}
                emissiveIntensity={0.6}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      {chart && (
        <mesh position={[0, h * 0.34, 0.022]}>
          <planeGeometry args={[w * 0.8, h * 0.06]} />
          <meshStandardMaterial color="#39507f" emissive="#39507f" emissiveIntensity={0.4} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}
