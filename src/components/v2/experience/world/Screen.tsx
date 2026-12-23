"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ACCENT } from "@/components/theme/accent";
import { C } from "./palette";

type V3 = [number, number, number];

type Chrome = "pos" | "kds" | "dashboard";

const chromeCache = new Map<string, THREE.CanvasTexture>();

/**
 * The static part of a screen's interface, drawn once: a header, a side menu
 * or ticket columns, and faint rows of text. The story's animated bars and
 * chart columns are drawn over it as separate meshes.
 */
function screenChrome(kind: Chrome, aspect: number): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const key = `${kind}|${aspect.toFixed(2)}`;
  const hit = chromeCache.get(key);
  if (hit) return hit;
  const W = 256;
  const H = Math.round(W / aspect);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  const dark = kind === "kds";
  const rr = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  // background and header
  ctx.fillStyle = dark ? "#0f1626" : "#f3f6fa";
  ctx.fillRect(0, 0, W, H);
  const head = Math.round(H * 0.14);
  ctx.fillStyle = dark ? "#18223a" : "#ffffff";
  ctx.fillRect(0, 0, W, head);
  ctx.fillStyle = dark ? "#2a3754" : "#e3e8ef";
  ctx.fillRect(0, head, W, 1);
  rr(10, head * 0.3, head * 0.4, head * 0.4, 3, ACCENT.path);
  rr(10 + head * 0.55, head * 0.38, 46, head * 0.24, 2, dark ? "#6f7ea0" : "#9aa5b5");
  rr(W - 40, head * 0.3, 30, head * 0.4, head * 0.2, dark ? "#2fbf71" : "#dfe7f0");
  if (kind === "pos") {
    // left: menu tiles; right: a basket panel with a total row
    const colW = Math.round(W * 0.58);
    const tile = Math.round((colW - 30) / 3);
    for (let i = 0; i < 9; i++) {
      const x = 10 + (i % 3) * (tile + 5);
      const y = head + 10 + Math.floor(i / 3) * (tile * 0.72 + 5);
      if (y + tile * 0.72 > H - 8) break;
      rr(x, y, tile, tile * 0.72, 4, "#ffffff");
      rr(x + 6, y + tile * 0.72 - 12, tile * 0.5, 4, 2, "#c7cfda");
    }
    rr(colW + 6, head + 10, W - colW - 16, H - head - 20, 5, "#ffffff");
    for (let i = 0; i < 4; i++) {
      const y = head + 22 + i * 14;
      if (y > H - 34) break;
      rr(colW + 14, y, 40 + ((i * 7) % 20), 4, 2, "#c7cfda");
      rr(W - 36, y, 18, 4, 2, "#c7cfda");
    }
    rr(colW + 14, H - 28, W - colW - 32, 12, 4, ACCENT.path);
  } else if (kind === "kds") {
    // three ticket columns
    const cols = 3;
    const gap = 6;
    const cw = (W - gap * (cols + 1)) / cols;
    for (let i = 0; i < cols; i++) {
      const x = gap + i * (cw + gap);
      rr(x, head + 8, cw, H - head - 16, 4, "#18223a");
      rr(x, head + 8, cw, 10, 4, [ACCENT.path, "#2fbf71", "#6f8fd1"][i]);
      for (let j = 0; j < 4; j++) {
        const y = head + 26 + j * 12;
        if (y > H - 16) break;
        rr(x + 6, y, cw * (0.45 + ((i + j) % 3) * 0.15), 4, 2, "#3a4a6b");
      }
    }
  } else {
    // dashboard: stat tiles above the chart area with axis lines
    const tw = (W - 30) / 3;
    for (let i = 0; i < 3; i++) {
      rr(10 + i * (tw + 5), head + 8, tw, 26, 4, "#ffffff");
      rr(16 + i * (tw + 5), head + 14, tw * 0.5, 4, 2, "#c7cfda");
      rr(16 + i * (tw + 5), head + 23, tw * 0.3, 6, 2, i === 0 ? ACCENT.path : "#39507f");
    }
    rr(10, head + 42, W - 20, H - head - 50, 4, "#ffffff");
    ctx.fillStyle = "#e6ebf2";
    for (let i = 0; i < 4; i++) ctx.fillRect(18, head + 54 + i * ((H - head - 72) / 4), W - 36, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  chromeCache.set(key, t);
  return t;
}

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
  const accent = ACCENT;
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
  const chrome = useMemo(() => screenChrome(chart ? "dashboard" : dark ? "kds" : "pos", w / h), [chart, dark, w, h]);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const colRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(() => {
    const a = getActive();
    if (screenMat.current) screenMat.current.emissiveIntensity = 0.35 + a * 0.5;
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
        <meshStandardMaterial color={frame} roughness={0.4} metalness={0.3} />
      </mesh>
      {/* glass face over the panel, catching the room's reflections */}
      <mesh position={[0, 0, 0.0185]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0} transparent opacity={0.08} envMapIntensity={1.5} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          ref={screenMat}
          color={chrome ? "#ffffff" : dark ? C.screenDark : C.screen}
          map={chrome}
          emissive={chrome ? "#ffffff" : dark ? "#1b2a44" : "#ffffff"}
          emissiveMap={chrome}
          emissiveIntensity={0.35}
          roughness={0.3}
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
