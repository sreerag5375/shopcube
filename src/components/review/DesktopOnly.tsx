"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

/** The designs are only laid out for screens this wide and up (see the `min-[800px]` classes below). */
const WIDE = "(min-width: 800px)";

function subscribe(onChange: () => void) {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
}

/**
 * Shows the landing page on tablets and desktops, and a short note on anything
 * narrower. CSS decides what is visible, so nothing flashes on load; the page
 * itself is then unmounted on small screens so a phone never runs the 3D scene.
 */
export function DesktopOnly({ name, preview, children }: { name: string; preview: string; children: React.ReactNode }) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => true);

  return (
    <>
      <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-6 py-12 text-center min-[800px]:hidden">
        <Image src="/images/shopcube-logo.png" alt="ShopCube" width={1100} height={250} className="h-[34px] w-auto" />
        <div className="relative mt-10 aspect-[16/10] w-full max-w-[420px] overflow-hidden rounded-[20px] border-[6px] border-ink bg-surface-warm">
          <Image src={preview} alt={`First screen of ${name}`} fill sizes="420px" className="object-cover object-top" />
        </div>
        <h1 className="font-display heading-tight mt-9 max-w-[420px] text-[30px] font-semibold text-ink">
          Please open {name} on a desktop or tablet
        </h1>
        <p className="mt-4 max-w-[380px] text-[16px] leading-relaxed text-muted">
          The mobile version isn’t designed yet. If you’re on a tablet, try turning it sideways.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to the designs
        </Link>
      </main>
      {wide && <div className="max-[799.98px]:hidden">{children}</div>}
    </>
  );
}
