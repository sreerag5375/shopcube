"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { STAGES, TOTAL_UNITS, stageFromT, HERO_UNITS } from "./stages";
import { progressStore, clamp01, smoothstep, useDerivedProgress } from "./progressStore";
import { useReducedMotion } from "./useReducedMotion";
import { StageCard } from "./StageCard";

const Scene = dynamic(() => import("./world/SceneEntry"), { ssr: false });

/**
 * Hero + seven-stage pinned 3D story. One sticky viewport, one continuous
 * scene; the DOM overlays (hero copy, stage card, closing message) are
 * driven from the same scroll timeline as the camera and pathway.
 */
export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const heroScrimRef = useRef<HTMLDivElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const stageScrimRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const active = useDerivedProgress(stageFromT);
  const final = useDerivedProgress((t) => t > TOTAL_UNITS - 0.5);

  /** Scroll smoothly to the first story stage (just past the hero). */
  const scrollToStory = () => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const p = (HERO_UNITS + 0.25) / TOTAL_UNITS;
    window.scrollTo({ top: top + travel * p, behavior: reduced ? "auto" : "smooth" });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, rect.height - vh);
      const p = clamp01(-rect.top / total);
      const t = p * TOTAL_UNITS;
      progressStore.set(t, p);

      const heroO = 1 - smoothstep(0.08, 0.5, t);
      if (heroRef.current) {
        heroRef.current.style.opacity = String(heroO);
        heroRef.current.style.transform = `translate3d(0, ${-t * 60}px, 0)`;
        heroRef.current.style.pointerEvents = heroO > 0.3 ? "auto" : "none";
      }
      if (heroScrimRef.current) heroScrimRef.current.style.opacity = String(heroO);
      if (calloutRef.current) calloutRef.current.style.opacity = String(heroO);
      const stagesO = smoothstep(0.5, 0.95, t);
      if (stagesRef.current) {
        stagesRef.current.style.opacity = String(stagesO);
        stagesRef.current.style.transform = `translate3d(0, ${(1 - stagesO) * 24}px, 0)`;
        stagesRef.current.style.pointerEvents = stagesO > 0.5 ? "auto" : "none";
      }
      if (stageScrimRef.current) stageScrimRef.current.style.opacity = String(stagesO);
      if (mobileRef.current) {
        mobileRef.current.style.opacity = String(stagesO);
        mobileRef.current.style.transform = `translate3d(0, ${(1 - stagesO) * 16}px, 0)`;
        mobileRef.current.style.pointerEvents = stagesO > 0.5 ? "auto" : "none";
      }
      const stage = stageFromT(t);
      const f = stage < 0 ? 0 : clamp01(t - HERO_UNITS - stage);
      if (mobileFillRef.current) mobileFillRef.current.style.transform = `scaleX(${f})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "30% 0px 30% 0px" },
    );
    io.observe(el);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const current = STAGES[Math.max(0, active)];

  return (
    <section
      id="story"
      ref={trackRef}
      className="relative"
      style={{ height: `calc(${TOTAL_UNITS} * 100svh)` }}
      aria-label="How ShopCube works, told through a working business"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Sky-to-canvas backdrop behind the world */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(120% 90% at 70% 10%, #dbe8f4 0%, #f3efe7 48%, #fafafa 100%)",
          }}
        />
        <div className="absolute inset-0 fade-in">
          <Scene active={inView} reducedMotion={reduced} />
        </div>

        {/* Desktop scrims: white fade behind the hero copy and the stage card */}
        <div
          ref={heroScrimRef}
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(250,250,250,0.94) 0%, rgba(250,250,250,0.82) 30%, rgba(250,250,250,0.45) 46%, rgba(250,250,250,0) 62%), radial-gradient(ellipse 58% 80% at 20% 46%, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.88) 40%, rgba(250,250,250,0) 100%)",
          }}
        />
        <div
          ref={stageScrimRef}
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            opacity: 0,
            background:
              "radial-gradient(ellipse 46% 62% at 16% 82%, rgba(250,250,250,0.96) 0%, rgba(250,250,250,0.78) 38%, rgba(250,250,250,0) 100%)",
          }}
        />
        {/* Mobile scrim for readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#fafafa] via-[#fafafa]/80 to-transparent lg:hidden" />

        {/* ---------- Hero callouts: what you are looking at ---------- */}
        <div ref={calloutRef} className="pointer-events-none absolute inset-0 z-20 hidden xl:block">
          {HERO_CALLOUTS.map((c, i) => (
            <Callout key={c.label} {...c} delay={700 + i * 260} />
          ))}
        </div>

        {/* ---------- Hero overlay ---------- */}
        <div
          ref={heroRef}
          className="absolute inset-x-0 top-0 z-20 pt-[18svh] will-change-transform lg:pt-[20vh]"
        >
          <div className="container-x">
            <div className="max-w-[620px]">
              <h1 className="font-display display-tight text-[44px] font-semibold text-ink sm:text-[56px] lg:text-[72px]">
                Run your restaurant.{" "}
                <span className="text-ink/60">Everything else works together.</span>
              </h1>
              <p className="mt-6 max-w-[480px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
                Manage orders, payments, kitchen operations, customers and your
                business from one connected platform.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={scrollToStory}>
                  Explore the platform
                  <ArrowDown />
                </button>
                <a href="#demo" className="btn btn-secondary">
                  Book a demo
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Desktop stage card ---------- */}
        <div
          ref={stagesRef}
          className="absolute bottom-16 left-0 z-20 hidden w-full will-change-transform lg:block"
          style={{ opacity: 0 }}
        >
          <div className="container-x">
            <StageCard active={active} final={final} />
          </div>
        </div>

        {/* ---------- Mobile stage card ---------- */}
        <div
          ref={mobileRef}
          className="absolute inset-x-0 bottom-0 z-20 pb-10 lg:hidden"
          style={{ opacity: 0 }}
        >
          <div className="container-x">
            {final ? (
              <div className="stage-swap rounded-[22px] bg-ink p-6 text-white">
                <p className="label-caps flex items-center gap-2.5 text-orange">
                  <span className="inline-block h-2 w-2 rounded-full bg-orange" />
                  ShopCube
                </p>
                <h2 className="font-display heading-tight mt-3 text-[26px] font-semibold">
                  One connected restaurant. <span className="text-white/60">First order to final report.</span>
                </h2>
                <a href="#platform" className="btn btn-orange btn-sm mt-5">
                  Explore the platform
                </a>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white font-display text-[15px] font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,.35)]">
                    {current.number}
                  </div>
                  <div className="flex gap-1.5">
                    {STAGES.map((s, i) => (
                      <span
                        key={s.id}
                        className="h-1.5 rounded-full transition-all duration-500"
                        style={{
                          width: i === active ? 22 : 6,
                          background: i === active ? "#ff4000" : i < active ? "#1c1c1c" : "rgba(28,28,28,.2)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <h2 className="font-display heading-tight mt-4 text-[27px] font-semibold text-ink">{current.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{current.description}</p>
                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-ink/10">
                  <div ref={mobileFillRef} className="h-full origin-left bg-orange" style={{ transform: "scaleX(0)" }} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Small pins over the hero scene that name the ShopCube product doing the work.
 * Percentages are tuned to the fixed hero camera and only shown from xl up.
 */
type CalloutSpec = { x: number; y: number; label: string; side?: "left" | "right" };

const HERO_CALLOUTS: CalloutSpec[] = [
  { x: 71.3, y: 34.6, label: "Kitchen tickets" },
  { x: 69.1, y: 43.7, label: "POS till", side: "left" },
  { x: 75.6, y: 44.8, label: "Card payments" },
  { x: 78.4, y: 55.6, label: "QR table ordering" },
];

function Callout({ x, y, label, side = "right", delay }: CalloutSpec & { delay: number }) {
  const left = side === "left";
  return (
    <div
      className="fade-in absolute flex items-center"
      style={{
        top: `${y}%`,
        ...(left ? { right: `${100 - x}%` } : { left: `${x}%` }),
        transform: "translateY(-50%)",
        flexDirection: left ? "row-reverse" : "row",
        animationDelay: `${delay}ms`,
      }}
    >
      <span className="relative grid h-2.5 w-2.5 shrink-0 place-items-center" style={{ marginLeft: left ? 0 : -5, marginRight: left ? -5 : 0 }}>
        <span className="soft-pulse absolute h-2.5 w-2.5 rounded-full bg-orange" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-orange ring-2 ring-white/70" />
      </span>
      <span className="h-px w-[22px] shrink-0 bg-ink/25" />
      <span className="whitespace-nowrap rounded-full bg-white/85 px-3 py-1.5 text-[11.5px] font-medium text-ink/80 shadow-[0_6px_18px_-10px_rgba(0,0,0,.5)] backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
