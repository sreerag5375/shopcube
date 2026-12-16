import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

function ArrowDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Still hero: the café photograph behind a white scrim, copy on the left. */
export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-canvas">
      <Image
        src="/images/cafe-counter.jpg"
        alt="A barista and a customer talking across the counter of a sunlit café"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* desktop: white fade from the left so the copy reads over the photograph */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(250,250,250,0.97) 0%, rgba(250,250,250,0.94) 28%, rgba(250,250,250,0.66) 46%, rgba(250,250,250,0.12) 64%, rgba(250,250,250,0) 74%), radial-gradient(ellipse 56% 78% at 18% 50%, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.86) 42%, rgba(250,250,250,0) 100%)",
        }}
      />
      {/* mobile: flat wash, the photograph sits behind the copy */}
      <div className="pointer-events-none absolute inset-0 bg-[#fafafa]/90 lg:hidden" />

      <div className="container-x relative flex min-h-[100svh] items-center pb-20 pt-[132px] lg:pb-28 lg:pt-[150px]">
        <Reveal group stagger="slow" className="max-w-[620px]">
          <h1 className="font-display display-tight text-[44px] font-semibold text-ink sm:text-[56px] lg:text-[72px]">
            One platform.{" "}
            <span className="text-ink/60">Everything your business needs to work together.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
            Connect your POS, online ordering, payments, kitchen operations and
            business management in one platform. Keep your people, processes and
            customer experiences working in sync.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#platform" className="btn btn-primary">
              Explore the platform
              <ArrowDown />
            </a>
            <a href="#demo" className="btn btn-outline-orange">
              Book a demo
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
