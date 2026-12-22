"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type V3 = [number, number, number];

const W = 1600;
const H = 880;
const INK = "#1f182c";
const MUTED = "#6f6a7c";
const LINE = "#e6e2ee";
const WARM = ["#ffb25e", "#f37f87", "#d97cc2", "#a97dff"];

/** Families as the page loaded them, so the screen matches the site's type. */
function families() {
  const root = getComputedStyle(document.documentElement);
  const sans = root.getPropertyValue("--font-geist").trim() || "system-ui, sans-serif";
  const display = root.getPropertyValue("--font-bricolage").trim() || sans;
  return { sans, display };
}

function warm(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  WARM.forEach((c, i) => g.addColorStop(i / (WARM.length - 1), c));
  return g;
}

function box(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill?: string | CanvasGradient, stroke?: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = "left") {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}

/**
 * ShopCube's marketing screen, setting up an offer for past customers. `step`
 * runs 0 to 4: name typed, audience picked, discount chosen, campaign live.
 */
function draw(ctx: CanvasRenderingContext2D, step: number) {
  const { sans, display } = families();
  const f = (w: number, px: number, fam = sans) => `${w} ${px}px ${fam}`;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#f6f4fa";
  ctx.fillRect(0, 0, W, H);

  // sidebar
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, 132, H);
  box(ctx, 34, 34, 64, 64, 18, warm(ctx, 34, 34, 64, 64));
  [170, 250, 330, 410, 490].forEach((y, i) => box(ctx, 42, y, 48, 48, 14, i === 3 ? "rgba(255,178,94,.95)" : "rgba(255,255,255,.12)"));

  // top bar
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(132, 0, W - 132, 96);
  ctx.fillStyle = LINE;
  ctx.fillRect(132, 95, W - 132, 2);
  text(ctx, "Marketing", 180, 50, f(500, 26), MUTED);
  ctx.font = f(500, 26);
  const crumb = ctx.measureText("Marketing").width;
  text(ctx, "/  New campaign", 180 + crumb + 18, 50, f(600, 26), INK);
  box(ctx, W - 230, 26, 180, 46, 23, undefined, LINE);
  text(ctx, "Save draft", W - 140, 50, f(500, 22), INK, "center");

  // the form
  box(ctx, 180, 134, 800, 712, 28, "#ffffff");
  text(ctx, "New campaign", 230, 196, f(600, 40, display), INK);

  text(ctx, "Campaign name", 230, 264, f(500, 22), MUTED);
  box(ctx, 230, 286, 700, 68, 16, "#ffffff", step === 1 ? "#ff9a3d" : LINE);
  if (step >= 1) text(ctx, "Weekend brunch offer", 256, 321, f(500, 27), INK);
  else text(ctx, "e.g. Weekend brunch offer", 256, 321, f(400, 27), "#aaa5b6");

  text(ctx, "Send to", 230, 394, f(500, 22), MUTED);
  const aud = [
    ["Past customers", step >= 2],
    ["All customers", false],
  ] as const;
  let ax = 230;
  aud.forEach(([label, on]) => {
    ctx.font = f(500, 24);
    const w = ctx.measureText(label).width + 52;
    box(ctx, ax, 416, w, 56, 28, on ? INK : "#ffffff", on ? undefined : LINE);
    text(ctx, label, ax + w / 2, 445, f(500, 24), on ? "#ffffff" : INK, "center");
    ax += w + 14;
  });

  text(ctx, "Discount", 230, 512, f(500, 22), MUTED);
  ["10% off", "20% off", "Free drink"].forEach((label, i) => {
    const x = 230 + i * 236;
    const on = step >= 3 && i === 1;
    box(ctx, x, 534, 220, 64, 16, on ? warm(ctx, x, 534, 220, 64) : "#ffffff", on ? undefined : LINE);
    text(ctx, label, x + 110, 567, f(600, 25), INK, "center");
  });

  // show on the ordering site
  text(ctx, "Show on your ordering site", 230, 650, f(500, 25), INK);
  const on = step >= 3;
  box(ctx, 860, 630, 70, 40, 20, on ? INK : "#dcd8e4");
  ctx.beginPath();
  ctx.arc(on ? 910 : 880, 650, 15, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // launch
  const live = step >= 4;
  box(ctx, 230, 720, 330, 76, 38, warm(ctx, 230, 720, 330, 76));
  text(ctx, live ? "Campaign live  ✓" : "Launch campaign", 395, 759, f(600, 27), INK, "center");
  if (live) text(ctx, "Sent to past customers", 590, 759, f(500, 23), MUTED);

  // preview
  text(ctx, "Preview", 1024, 168, f(500, 22), MUTED);
  box(ctx, 1024, 192, 520, 520, 28, "#ffffff");
  if (step >= 3) {
    box(ctx, 1024, 192, 520, 290, 28, warm(ctx, 1024, 192, 520, 290));
    ctx.fillRect(1024, 452, 520, 30);
    text(ctx, "20% off", 1064, 290, f(600, 92, display), INK);
    text(ctx, "Weekend brunch", 1066, 380, f(600, 34), INK);
    text(ctx, "Sat – Sun, 9am – 2pm", 1066, 428, f(500, 25), "rgba(31,24,44,.72)");
    text(ctx, "Applied at checkout on", 1064, 546, f(500, 24), MUTED);
    text(ctx, "your ordering site", 1064, 582, f(500, 24), MUTED);
    box(ctx, 1064, 626, 200, 52, 26, INK);
    text(ctx, "Order now", 1164, 652, f(600, 22), "#ffffff", "center");
  } else {
    box(ctx, 1024, 192, 520, 290, 28, "#efecf5");
    [[1064, 300, 260], [1066, 380, 200], [1064, 546, 300], [1064, 582, 220]].forEach(([x, y, w]) => box(ctx, x, y - 14, w, 28, 14, "#e7e3ee"));
  }
}

/**
 * A wall-mounted TV in the owner's office, showing the marketing screen. It
 * dims while idle and comes up as `getActive()` rises; `getStep()` moves the
 * screen through setting up the campaign.
 */
export function CampaignTV({
  position,
  w = 1.9,
  h = 1.05,
  getActive,
  getStep,
}: {
  position: V3;
  w?: number;
  h?: number;
  getActive: () => number;
  getStep: () => number;
}) {
  // the canvas and its texture are made once; after that they are only reached through the material
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const shown = useRef(-1);
  const dim = useMemo(() => new THREE.Color("#7d7889"), []);
  const full = useMemo(() => new THREE.Color("#ffffff"), []);

  const paint = (step: number) => {
    const map = mat.current?.map;
    const ctx = (map?.image as HTMLCanvasElement | undefined)?.getContext("2d");
    if (!map || !ctx) return;
    draw(ctx, step);
    map.needsUpdate = true;
    shown.current = step;
  };

  // paint again once the web fonts are in, so the text uses them
  useEffect(() => {
    const m = mat.current;
    paint(0);
    document.fonts?.ready.then(() => paint(Math.max(0, shown.current)));
    return () => m?.map?.dispose();
     
  }, []);

  useFrame(() => {
    const step = getStep();
    if (step !== shown.current) paint(step);
    if (mat.current) mat.current.color.lerpColors(dim, full, getActive());
  });

  const bezel = 0.045;
  return (
    <group position={position}>
      {/* slim body standing off the wall */}
      <mesh castShadow position={[0, 0, -0.01]}>
        <boxGeometry args={[w + bezel * 2, h + bezel * 2, 0.06]} />
        <meshStandardMaterial color="#121016" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={mat} map={texture ?? undefined} toneMapped={false} />
      </mesh>
      {/* a faint sheen across the glass */}
      <mesh position={[0, 0, 0.023]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.04} depthWrite={false} />
      </mesh>
    </group>
  );
}
