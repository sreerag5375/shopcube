"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Two custom cursors to compare, picked with the pill in the bottom-left corner.
 * Ring is the default. Only runs for a mouse or trackpad, and never
 * when the visitor has asked for reduced motion. Text fields keep the system caret.
 */

const KEY = "shopcube-cursor-3";
const NAMES = ["Ring", "Magnetic"];
const ORANGE = "#ff8a0a";
const VIOLET = "#7b22ff";
const HOT = 'a, button, [role="button"], [role="radio"], summary, label';
const FIELD = "input, textarea, select";

let value = 0;
let ready = false;
const listeners = new Set<() => void>();
const valid = (n: number) => Number.isInteger(n) && n >= 0 && n < NAMES.length;

function init() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  try {
    const stored = Number(window.localStorage.getItem(KEY) ?? "0");
    if (valid(stored)) value = stored;
  } catch {
    /* nothing stored yet */
  }
  const q = new URLSearchParams(window.location.search).get("cursor");
  if (q !== null && valid(Number(q))) value = Number(q);
}
function set(n: number) {
  value = n;
  try {
    window.localStorage.setItem(KEY, String(n));
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function CursorLab() {
  const picked = useSyncExternalStore(
    subscribe,
    () => {
      init();
      return value;
    },
    () => 0,
  );
  // 1 is the ring, 2 the magnetic dot
  const mode = picked + 1;
  const layer = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const shape = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const wrap = layer.current;
    if (!wrap) return;
    root.dataset.cursor = String(mode);

    // pointer, follower, and what is under the pointer
    let mx = -100, my = -100;
    let fx = -100, fy = -100, fw = 14, fh = 14, fr = 7;
    let seen = false, down = false, scale = 1;
    let hot: Element | null = null;
    let field = false;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        fx = mx;
        fy = my;
      }
      const t = e.target as Element | null;
      field = !!t?.closest?.(FIELD);
      hot = field ? null : (t?.closest?.(HOT) ?? null);
    };
    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const onLeave = () => {
      seen = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const show = seen && !field;
      wrap.style.opacity = show ? "1" : "0";
      const d = dot.current, s = shape.current;

      if (mode === 1 && d && s) {
        // a dot on the pointer, a ring that lags behind and swells over anything clickable
        fx = lerp(fx, mx, 0.16);
        fy = lerp(fy, my, 0.16);
        scale = lerp(scale, down ? 0.75 : hot ? 1.9 : 1, 0.18);
        d.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%) scale(${hot ? 0 : 1})`;
        s.style.transform = `translate(${fx}px, ${fy}px) translate(-50%, -50%) scale(${scale})`;
        s.style.background = hot ? "rgba(123, 34, 255, 0.14)" : "transparent";
      }

      if (mode === 2 && s) {
        // a dot that snaps onto buttons and links and takes their shape
        let tx = mx, ty = my, tw = 14, th = 14, tr = 7, snap = false;
        if (hot) {
          const b = hot.getBoundingClientRect();
          if (b.width <= 420 && b.height <= 140 && b.width > 0) {
            const pad = 6;
            snap = true;
            tw = b.width + pad * 2;
            th = b.height + pad * 2;
            // lean a little towards the pointer, so the shape feels held, not locked
            tx = b.left + b.width / 2 + (mx - (b.left + b.width / 2)) * 0.12;
            ty = b.top + b.height / 2 + (my - (b.top + b.height / 2)) * 0.12;
            const cr = parseFloat(getComputedStyle(hot).borderTopLeftRadius) || 10;
            tr = Math.min(cr + pad, th / 2);
          } else {
            tw = th = 44;
            tr = 22;
          }
        }
        const k = snap ? 0.2 : 0.3;
        fx = lerp(fx, tx, k);
        fy = lerp(fy, ty, k);
        fw = lerp(fw, tw, 0.2);
        fh = lerp(fh, th, 0.2);
        fr = lerp(fr, tr, 0.2);
        scale = lerp(scale, down ? 0.94 : 1, 0.25);
        s.style.width = `${fw}px`;
        s.style.height = `${fh}px`;
        s.style.borderRadius = `${fr}px`;
        s.style.transform = `translate(${fx}px, ${fy}px) translate(-50%, -50%) scale(${scale})`;
        s.style.background = hot ? "rgba(255, 138, 10, 0.14)" : ORANGE;
        s.style.borderColor = hot ? ORANGE : "transparent";
      }

    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      delete root.dataset.cursor;
    };
  }, [mode]);

  const base = "absolute left-0 top-0 will-change-transform";
  return (
    <>
      <div ref={layer} aria-hidden className="pointer-events-none fixed inset-0 z-[90] opacity-0 transition-opacity duration-200">
        {mode === 1 && (
          <>
            <div ref={shape} className={`${base} h-8 w-8 rounded-full transition-[background] duration-200`} style={{ border: `1.5px solid ${VIOLET}` }} />
            <div ref={dot} className={`${base} h-1.5 w-1.5 rounded-full transition-transform duration-200`} style={{ background: ORANGE }} />
          </>
        )}
        {mode === 2 && <div ref={shape} className={`${base} border-[1.5px] transition-[background,border-color] duration-200`} />}
      </div>

      <div
        role="radiogroup"
        aria-label="Cursor style"
        className="fixed bottom-5 left-5 z-[80] hidden items-center gap-0.5 rounded-full border border-ink/10 bg-white/90 p-1 shadow-[0_14px_40px_-18px_rgba(20,14,40,.5)] backdrop-blur lg:flex"
      >
        {NAMES.map((name, i) => {
          const on = i === picked;
          return (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => set(i)}
              className={`font-display h-8 rounded-full px-3 text-[12px] font-medium transition-colors ${on ? "bg-ink text-white" : "text-ink/55 hover:text-ink"}`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </>
  );
}
