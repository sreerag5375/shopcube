"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAccent } from "@/components/theme/themeStore";

/** Draws a dark pill with an orange dot and the role name into a canvas texture. */
function makeLabelTexture(text: string, accent: string) {
  const scale = 2;
  const fontPx = 30 * scale;
  const padX = 22 * scale;
  const dot = 9 * scale;
  const h = 56 * scale;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const family = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  ctx.font = `500 ${fontPx}px ${family}`;
  const textW = ctx.measureText(text).width;
  const w = Math.ceil(padX * 2 + dot + 12 * scale + textW);
  canvas.width = w;
  canvas.height = h;
  // pill
  ctx.fillStyle = "#1c1c1c";
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, h / 2);
  ctx.fill();
  // dot
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(padX + dot / 2, h / 2, dot / 2, 0, Math.PI * 2);
  ctx.fill();
  // text
  ctx.font = `500 ${fontPx}px ${family}`;
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "middle";
  ctx.fillText(text, padX + dot + 12 * scale, h / 2 + 1);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}

/**
 * A role label rendered as a sprite (no DOM, no extra React roots), which
 * fades and scales in when `show` is true.
 */
export function RoleLabel({ text, show, y = 1.9 }: { text: string; show: boolean; y?: number }) {
  const { path } = useAccent();
  const { tex, aspect } = useMemo(() => makeLabelTexture(text, path), [text, path]);
  useEffect(() => () => tex.dispose(), [tex]);
  const sprite = useRef<THREE.Sprite>(null);
  const mat = useRef<THREE.SpriteMaterial>(null);
  const cur = useRef(0);
  const H = 0.46;

  useFrame((_, dt) => {
    const target = show ? 1 : 0;
    cur.current += (target - cur.current) * (1 - Math.exp(-7 * Math.min(dt, 0.05)));
    const v = cur.current;
    if (sprite.current) {
      sprite.current.scale.set(H * aspect * Math.max(v, 0.001), H * Math.max(v, 0.001), 1);
      sprite.current.position.y = y + 0.12 * v;
    }
    if (mat.current) mat.current.opacity = v;
  });

  return (
    <sprite ref={sprite} position={[0, y, 0]} renderOrder={20} scale={[0.001, 0.001, 1]}>
      <spriteMaterial ref={mat} map={tex} transparent opacity={0} depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}
