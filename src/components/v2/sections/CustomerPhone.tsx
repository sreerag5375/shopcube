import Image from "next/image";
import { IMG } from "@/lib/images";

/** Inline settings for the `.ph` animation helper in globals.css. */
const ph = (name: string, d = 0, t = 0.7, extra: React.CSSProperties = {}) =>
  ({ "--ph": `ph-${name}`, "--d": `${d}s`, "--t": `${t}s`, ...extra }) as React.CSSProperties;

/** Quiet paper tones; orange is the only strong colour on any screen. */
const SAND = "#e9e4dc";
const CONFETTI = ["var(--orange)", "#1c1c1c", "#c9c1b4", "#ffffff", "#c9c1b4"];

/** A burst of paper in the site's own tones, thrown out from the centre. */
function Confetti({ delay }: { delay: number }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
        const r = 92 + ((i * 37) % 58);
        return (
          <span
            key={i}
            className="ph absolute block"
            style={ph("burst", delay, 1.1, {
              width: i % 3 === 0 ? 8 : 6,
              height: i % 3 === 0 ? 8 : 13,
              borderRadius: i % 3 === 0 ? 99 : 2,
              background: CONFETTI[i % CONFETTI.length],
              transform: `translate(${(Math.cos(a) * r * 0.95).toFixed(1)}px, ${(Math.sin(a) * r * (a > Math.PI ? 1 : 0.6)).toFixed(1)}px) rotate(${(i * 47) % 180}deg)`,
            })}
          />
        );
      })}
    </div>
  );
}

function Tick({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12.500 4.500 4.500L19 7.500" />
    </svg>
  );
}

function Cup({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M16 11h1.500a2.500 2.500 0 0 1 0 5H16M8 3.500v2M12 3.500v2" />
    </svg>
  );
}

/** 01: the order arrives as a message. */
function OrderScreen() {
  return (
    <div className="h-full bg-canvas px-3.5 pt-[58px] text-ink">
      <div className="flex items-baseline justify-between px-1.5 pb-3">
        <p className="font-display text-[24px] font-semibold tracking-[-0.02em]">Inbox</p>
        <p className="text-[12px] text-muted">Your café</p>
      </div>
      <div className="ph rounded-[20px] border border-orange/40 bg-white p-4" style={ph("rise", 0.3)}>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange" />
          <p className="font-display flex-1 text-[15px] font-semibold">Order confirmed</p>
          <span className="text-[11.5px] text-muted">Mon</span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {[
            { img: IMG.latte, name: "Flat white", price: "£3.40" },
            { img: IMG.croissant, name: "Croissant", price: "£2.80" },
          ].map((x, i) => (
            <li key={x.name} className="ph flex items-center gap-3" style={ph("rise", 0.55 + i * 0.15)}>
              <span className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[14px]">
                <Image src={x.img} alt="" fill sizes="80px" className="object-cover" />
              </span>
              <span className="flex-1 text-[14px] font-medium">{x.name}</span>
              <span className="text-[13px] text-muted tabular-nums">{x.price}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/8">
          <div className="ph h-full origin-left rounded-full bg-orange" style={ph("fill", 1, 2.4, { width: "72%" })} />
        </div>
        <p className="mt-2 text-[12px] text-muted">Ready in 10 minutes</p>
      </div>
      {/* older mail, only suggested */}
      {[0.5, 0.3].map((o) => (
        <div key={o} className="mt-2.5 rounded-[20px] border border-ink/8 bg-white p-4" style={{ opacity: o }}>
          <div className="h-2.5 w-[45%] rounded-full bg-ink/15" />
          <div className="mt-3 h-2 w-[80%] rounded-full bg-ink/8" />
        </div>
      ))}
    </div>
  );
}

/** 02: the customer becomes a member. */
function JoinScreen() {
  return (
    <div className="h-full bg-surface-warm px-4 pt-[82px] text-center text-ink">
      <div className="relative mx-auto h-[148px] w-[148px]">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="ph ph-only-motion absolute inset-0 rounded-full border-2 border-orange/50"
            style={ph("ring", 0.6 + i * 0.8, 1.6, { animationIterationCount: "infinite" })}
          />
        ))}
        <Confetti delay={0.75} />
        <span className="ph absolute inset-0 overflow-hidden rounded-full border-[5px] border-white" style={ph("pop", 0.25)}>
          <Image src={IMG.customerAvatar} alt="" fill sizes="300px" className="object-cover object-[50%_20%]" />
        </span>
        <span className="ph absolute -bottom-1 right-1 grid h-12 w-12 place-items-center rounded-full border-4 border-surface-warm bg-orange text-on-accent" style={ph("pop", 0.85, 0.6)}>
          <Tick />
        </span>
      </div>
      <p className="ph font-display relative mt-7 text-[26px] font-semibold tracking-[-0.02em]" style={ph("rise", 0.6)}>
        Priya’s in
      </p>

      <div className="ph mt-6 rounded-[24px] bg-white p-5 text-left text-ink shadow-[0_24px_40px_-24px_rgba(0,0,0,.35)]" style={ph("rise", 1)}>
        <div className="flex items-center justify-between">
          <p className="font-display text-[14px] font-semibold">Loyalty member</p>
          <p className="ph font-display text-[22px] font-semibold text-orange tabular-nums" style={ph("pop", 1.9, 0.5)}>
            +25
          </p>
        </div>
        {/* the first cup of the card fills in */}
        <div className="mt-3.5 flex justify-between">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-ink/6 text-ink/25">
              <Cup size={18} />
              {i === 0 && (
                <span className="ph absolute inset-0 grid place-items-center rounded-full bg-orange text-on-accent" style={ph("pop", 1.6, 0.5)}>
                  <Cup size={18} />
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 03: a present opens. */
function TreatScreen() {
  return (
    <div className="h-full bg-canvas px-4 pt-[74px] text-ink">
      <div className="relative mx-auto h-[236px] w-[230px]">
        <div className="absolute inset-x-0 top-[96px]">
          <Confetti delay={1.05} />
        </div>
        {/* what was inside */}
        <div className="ph absolute left-1/2 top-1 z-10 -ml-[50px] grid h-[100px] w-[100px] place-items-center rounded-full bg-white text-orange shadow-[0_18px_36px_-16px_rgba(0,0,0,.35)]" style={ph("out", 1.05, 0.8)}>
          <Cup size={50} />
        </div>
        <div className="ph absolute inset-x-0 bottom-0" style={ph("shake", 0.45, 0.6, { transformOrigin: "50% 100%" })}>
          <svg viewBox="0 0 230 150" className="relative w-full overflow-visible" aria-hidden>
            {/* flat orange unless the variant sets the two ends (variant 2 fades it into violet) */}
            <defs>
              <linearGradient id="gift-ribbon" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="150">
                <stop offset="0" stopColor="var(--grad-start, var(--orange))" />
                <stop offset="0.45" stopColor="var(--orange)" />
                <stop offset="0.64" stopColor="var(--grad-m1, var(--orange))" />
                <stop offset="0.82" stopColor="var(--grad-m2, var(--orange))" />
                <stop offset="1" stopColor="var(--grad-end, var(--orange))" />
              </linearGradient>
            </defs>
            <rect x="35" y="52" width="160" height="98" rx="12" fill="#2a2a2a" />
            <rect x="101" y="52" width="28" height="98" fill="url(#gift-ribbon)" />
            {/* lid, tipped off to the side once the box is open */}
            <g
              className="ph"
              style={ph("lid", 1, 0.6, { transform: "translate(40px, 2px) rotate(32deg)", transformOrigin: "190px 50px" })}
            >
              <rect x="24" y="26" width="182" height="32" rx="9" fill="#3a3a3a" />
              <rect x="101" y="26" width="28" height="32" fill="url(#gift-ribbon)" />
              <path d="M115 26c-30 0-36-26-18-26 12 0 18 14 18 26Zm0 0c30 0 36-26 18-26-12 0-18 14-18 26Z" fill="none" stroke="url(#gift-ribbon)" strokeWidth="8" strokeLinejoin="round" />
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="ph flex items-center gap-3.5 rounded-[20px] border border-ink/8 bg-white p-3.5" style={ph("rise", 1.45)}>
          <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-orange text-on-accent">
            <Cup size={24} />
          </span>
          <span className="font-display flex-1 text-[17px] font-semibold">Free coffee</span>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white">
            <Tick size={14} />
          </span>
        </div>
        <div className="ph flex items-center gap-3.5 rounded-[20px] p-3.5" style={ph("rise", 1.65, 0.7, { background: SAND })}>
          <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-ink text-white">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" aria-hidden>
              <rect x="2.500" y="5.500" width="19" height="13" rx="2.500" />
              <path d="M8 5.500v13M2.500 11h19" />
            </svg>
          </span>
          <span className="font-display flex-1 text-[17px] font-semibold">Gift card</span>
          <span className="font-display text-[19px] font-semibold tabular-nums">£10</span>
        </div>
      </div>
    </div>
  );
}

/** 04: the same customer taps the same order again. */
function ReturnScreen() {
  return (
    <div className="h-full bg-surface-warm px-4 pt-[62px] text-ink">
      <div className="ph flex items-center gap-3" style={ph("rise", 0.25)}>
        <span className="relative h-12 w-12 overflow-hidden rounded-full border-[3px] border-white">
          <Image src={IMG.customerAvatar} alt="" fill sizes="80px" className="object-cover object-[50%_20%]" />
        </span>
        <p className="font-display text-[19px] font-semibold leading-tight tracking-[-0.01em]">Hello again, Priya</p>
      </div>

      <div className="ph mt-4 overflow-hidden rounded-[26px] bg-white shadow-[0_26px_44px_-28px_rgba(0,0,0,.4)]" style={ph("rise", 0.45)}>
        <div className="relative h-[176px]">
          <Image src={IMG.latte} alt="" fill sizes="400px" className="object-cover" />
        </div>
        <div className="p-4">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-[17px] font-semibold">Flat white</p>
            <p className="text-[13px] text-muted">Your usual</p>
          </div>
          <div className="ph relative mt-3.5" style={ph("press", 1.65, 0.35)}>
            <span className="grid h-[50px] place-items-center rounded-full bg-ink text-[15px] font-medium text-white">Order again</span>
            <span className="ph absolute inset-0 flex items-center justify-center gap-2 rounded-full bg-orange text-[15px] font-medium text-on-accent" style={ph("show", 1.9, 0.25)}>
              <span className="ph" style={ph("pop", 2, 0.5)}>
                <Tick size={18} />
              </span>
              Ordered
            </span>
            {/* the customer's thumb */}
            <span className="ph ph-only-motion absolute right-[26%] top-3 h-9 w-9 rounded-full border-2 border-white bg-white/45" style={ph("tap", 0.95, 1.1)} />
          </div>
        </div>
      </div>

      <div className="ph mt-4 flex justify-between rounded-[22px] bg-white px-4 py-3.5" style={ph("rise", 0.65)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`relative grid h-[38px] w-[38px] place-items-center rounded-full ${i < 2 ? "bg-orange text-on-accent" : "bg-ink/6 text-ink/25"}`}>
            <Cup size={18} />
            {i === 2 && (
              <span className="ph absolute inset-0 grid place-items-center rounded-full bg-orange text-on-accent" style={ph("pop", 2.3, 0.5)}>
                <Cup size={18} />
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [OrderScreen, JoinScreen, TreatScreen, ReturnScreen];
const LABELS = [
  "Phone showing a confirmed order for a flat white and a croissant",
  "Phone showing the customer joining the loyalty programme and earning points",
  "Phone showing a gift box opening with a free coffee and a gift card",
  "Phone showing the customer ordering their usual again",
];

/** The customer's phone. Each moment is a full screen that slides over the last. */
export function CustomerPhone({ active }: { active: number }) {
  const Screen = SCREENS[active];
  const Last = SCREENS[(active + SCREENS.length - 1) % SCREENS.length];
  return (
    <div
      role="img"
      aria-label={LABELS[active]}
      className="h-[620px] w-[290px] rounded-[46px] bg-[#0d0d0d] p-2.5 shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)] sm:w-[310px]"
    >
      <div className="relative h-full overflow-hidden rounded-[37px] bg-canvas">
        {/* the screen being covered, already in its finished state */}
        <div key={`last-${active}`} className="ph-still absolute inset-0 isolate" aria-hidden>
          <Last />
        </div>
        <div key={active} className="ph absolute inset-0 isolate" style={ph("screen", 0, 0.65)}>
          <Screen />
        </div>
        <div className="absolute left-1/2 top-4 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#0d0d0d]" />
      </div>
    </div>
  );
}
