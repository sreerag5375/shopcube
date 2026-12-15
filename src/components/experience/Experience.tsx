"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { STAGES, TOTAL_UNITS, stageFromT, HERO_UNITS } from "./stages";
import { progressStore, clamp01, smoothstep, useDerivedProgress } from "./progressStore";
import { useReducedMotion } from "./useReducedMotion";
import { StageCard } from "./StageCard";
import { useVariant } from "@/components/variant/variantStore";

const Scene = dynamic(() => import("./world/SceneEntry"), { ssr: false });

/**
 * Hero + seven-stage pinned 3D story. One sticky viewport, one continuous
 * scene; the DOM overlays (hero copy, numbered stages, final message) are
 * driven from the same scroll timeline as the camera and pathway.
 */
export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const heroScrimRef = useRef<HTMLDivElement>(null);
  const stageScrimRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const active = useDerivedProgress(stageFromT);
  const finalB = useDerivedProgress((t) => t > TOTAL_UNITS - 0.5);
  const variant = useVariant();
  const isB = variant === "b";

  const isBRef = useRef(isB);
  useEffect(() => {
    isBRef.current = isB;
    // Re-run the scroll handler so end-of-story fades match the variant.
    window.dispatchEvent(new Event("resize"));
  }, [isB]);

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
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(1 - smoothstep(0.02, 0.2, t));
      }
      const endFade = isBRef.current ? 1 : 1 - smoothstep(TOTAL_UNITS - 0.75, TOTAL_UNITS - 0.4, t);
      const stagesO = smoothstep(0.5, 0.95, t) * endFade;
      if (stagesRef.current) {
        stagesRef.current.style.opacity = String(stagesO);
        stagesRef.current.style.transform = `translate3d(0, ${(1 - stagesO) * 24}px, 0)`;
        stagesRef.current.style.pointerEvents = stagesO > 0.5 ? "auto" : "none";
      }
      if (stageScrimRef.current) stageScrimRef.current.style.opacity = String(stagesO);
      if (mobileRef.current) {
        mobileRef.current.style.opacity = String(stagesO);
        mobileRef.current.style.transform = `translate3d(0, ${(1 - stagesO) * 16}px, 0)`;
      }
      const stage = stageFromT(t);
      const f = stage < 0 ? 0 : clamp01(t - HERO_UNITS - stage);
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${f})`;
      if (mobileFillRef.current) mobileFillRef.current.style.transform = `scaleX(${f})`;

      const finalO = smoothstep(TOTAL_UNITS - 0.5, TOTAL_UNITS - 0.12, t);
      if (finalRef.current) {
        finalRef.current.style.opacity = String(finalO);
        finalRef.current.style.transform = `translate3d(0, ${(1 - finalO) * 30}px, 0)`;
        finalRef.current.style.pointerEvents = finalO > 0.6 ? "auto" : "none";
      }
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
          {isB ? (
            <Scene key="b" active={inView} reducedMotion={reduced} extended dotted flow rings={false} />
          ) : (
            <Scene key="a" active={inView} reducedMotion={reduced} />
          )}
        </div>

        {/* Desktop scrims: soft canvas glow behind the hero copy and the stage list */}
        <div
          ref={heroScrimRef}
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background: isB
              ? "linear-gradient(90deg, rgba(250,250,250,0.94) 0%, rgba(250,250,250,0.82) 30%, rgba(250,250,250,0.45) 46%, rgba(250,250,250,0) 62%), radial-gradient(ellipse 58% 80% at 20% 46%, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.88) 40%, rgba(250,250,250,0) 100%)"
              : "radial-gradient(ellipse 52% 70% at 18% 38%, rgba(250,250,250,0.96) 0%, rgba(250,250,250,0.8) 35%, rgba(250,250,250,0) 100%)",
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

        {/* ---------- Hero overlay ---------- */}
        <div
          ref={heroRef}
          className="absolute inset-x-0 top-0 z-20 pt-[18svh] will-change-transform lg:pt-[20vh]"
        >
          <div className="container-x">
            <div className="max-w-[620px]">
              {!isB && (
                <p className="label-caps mb-6 flex items-center gap-3 text-ink/80">
                  <span className="inline-block h-2 w-2 rounded-full bg-orange" />
                  Hospitality operations platform
                </p>
              )}
              <h1 className="font-display display-tight text-[44px] font-semibold text-ink sm:text-[56px] lg:text-[72px]">
                Everything your business needs.{" "}
                <span className="text-ink/60">All working together.</span>
              </h1>
              <p className="mt-6 max-w-[480px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
                Connect your operations, people, payments and customers with one
                platform designed to make managing your business simpler.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={scrollToStory}>
                  Explore how it works
                  <ArrowDown />
                </button>
                <a href="#demo" className="btn btn-secondary">
                  Book a demo
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint (variant 01) */}
        {!isB && (
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-7 right-5 z-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[12px] font-medium tracking-wide text-ink/70 backdrop-blur">
            <span className="relative block h-6 w-3.5 rounded-full border border-ink/25">
              <span className="scroll-dot absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-orange" />
            </span>
            <span className="hidden sm:inline">Scroll to explore the business</span>
            <span className="sm:hidden">Scroll to explore</span>
          </div>
        </div>
        )}

        {/* ---------- Desktop stage list ---------- */}
        <div
          ref={stagesRef}
          className={`absolute left-0 z-20 hidden w-full will-change-transform lg:block ${isB ? "bottom-24" : "bottom-16"}`}
          style={{ opacity: 0 }}
        >
          <div className="container-x">
            {isB ? (
              <StageCard active={active} final={finalB} />
            ) : (
            <ol className="w-[560px] max-w-[46vw]">
              {STAGES.map((s, i) => {
                const isActive = i === active;
                const isPast = i < active;
                return (
                  <li
                    key={s.id}
                    id={`stage-${i + 1}`}
                    className="grid grid-cols-[64px_1fr] items-start gap-x-6"
                    style={{
                      transition: "opacity .5s ease",
                      opacity: isActive ? 1 : isPast ? 0.42 : 0.72,
                    }}
                  >
                    <div className="relative flex flex-col items-center">
                      <div
                        className="flex items-center justify-center rounded-[14px] font-display font-semibold"
                        style={{
                          width: isActive ? 64 : 40,
                          height: isActive ? 64 : 40,
                          fontSize: isActive ? 18 : 14,
                          color: isActive ? "#1c1c1c" : "#6e6e6e",
                          background: isActive ? "#ffffff" : "transparent",
                          boxShadow: isActive
                            ? "0 10px 30px -12px rgba(0,0,0,.35), 0 1px 0 rgba(0,0,0,.05)"
                            : "none",
                          transition:
                            "width .55s cubic-bezier(.2,.8,.2,1), height .55s cubic-bezier(.2,.8,.2,1), background .4s ease, box-shadow .5s ease, font-size .4s ease",
                        }}
                      >
                        {s.number}
                      </div>
                      {/* progress rail under the active number */}
                      <div
                        className="relative mt-3 w-[2px] overflow-hidden rounded-full bg-ink/12"
                        style={{
                          height: isActive ? 120 : 0,
                          opacity: isActive ? 1 : 0,
                          transition: "height .55s cubic-bezier(.2,.8,.2,1), opacity .4s ease",
                        }}
                      >
                        {isActive && (
                          <div
                            ref={fillRef}
                            className="absolute inset-0 origin-top bg-orange"
                            style={{ transform: "scaleY(0)" }}
                          />
                        )}
                      </div>
                    </div>
                    <div className={isActive ? "pb-6 pt-1" : "pb-1 pt-0"} style={{ transition: "padding .5s ease" }}>
                      <h2
                        className="font-display heading-tight font-semibold text-ink"
                        style={{
                          fontSize: isActive ? 34 : 15,
                          lineHeight: isActive ? 1.1 : 2.6,
                          transition:
                            "font-size .55s cubic-bezier(.2,.8,.2,1), line-height .55s cubic-bezier(.2,.8,.2,1)",
                        }}
                      >
                        {s.title}
                      </h2>
                      <div
                        className="grid"
                        style={{
                          gridTemplateRows: isActive ? "1fr" : "0fr",
                          transition: "grid-template-rows .55s cubic-bezier(.2,.8,.2,1)",
                        }}
                      >
                        <p
                          className="overflow-hidden text-[16px] leading-relaxed text-muted"
                          style={{
                            opacity: isActive ? 1 : 0,
                            transition: "opacity .5s ease .1s",
                          }}
                        >
                          <span className="block pt-3 max-w-[440px]">{s.description}</span>
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            )}
          </div>
        </div>

        {/* ---------- Mobile stage card ---------- */}
        <div
          ref={mobileRef}
          className="absolute inset-x-0 bottom-0 z-20 pb-20 lg:hidden"
          style={{ opacity: 0 }}
        >
          <div className="container-x">
            {isB && finalB ? (
              <div className="stage-swap rounded-[22px] bg-ink p-6 text-white">
                <p className="label-caps flex items-center gap-2.5 text-orange">
                  <span className="inline-block h-2 w-2 rounded-full bg-orange" />
                  ShopCube
                </p>
                <h2 className="font-display heading-tight mt-3 text-[26px] font-semibold">
                  Everything connected. <span className="text-white/60">Business moving forward.</span>
                </h2>
                <a href="#platform" className="btn btn-orange btn-sm mt-5">
                  Explore the platform
                </a>
              </div>
            ) : (
            <>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white font-display text-[15px] font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,.35)]">
                {STAGES[Math.max(0, active)].number}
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
            <h2 className="font-display heading-tight mt-4 text-[27px] font-semibold text-ink">
              {STAGES[Math.max(0, active)].title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {STAGES[Math.max(0, active)].description}
            </p>
            <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-ink/10">
              <div ref={mobileFillRef} className="h-full origin-left bg-orange" style={{ transform: "scaleX(0)" }} />
            </div>
            </>
            )}
          </div>
        </div>

        {/* ---------- Final message (variant 01) ---------- */}
        {!isB && (
        <div
          ref={finalRef}
          className="absolute inset-0 z-20 flex items-center justify-center text-center will-change-transform"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <div className="container-x">
            <div className="mx-auto max-w-[760px] rounded-[32px] bg-white/75 px-6 py-10 backdrop-blur-md sm:px-12 sm:py-14">
              <p className="label-caps mb-5 flex items-center justify-center gap-3 text-orange">
                <span className="inline-block h-2 w-2 rounded-full bg-orange" />
                ShopCube
              </p>
              <h2 className="font-display display-tight text-[36px] font-semibold text-ink sm:text-[52px] lg:text-[60px]">
                Everything connected.
                <br />
                Business moving forward.
              </h2>
              <a href="#platform" className="btn btn-primary mt-8">
                Explore the ShopCube platform
                <ArrowDown />
              </a>
            </div>
          </div>
        </div>
        )}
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
