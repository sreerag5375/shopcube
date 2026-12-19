import Image from "next/image";

/**
 * ShopCube's three product screens, redrawn for the website: the same parts and
 * the same kind of content as the real apps, in this site's own style.
 *
 * They are drawn for a canvas 1000 units wide. One unit is 0.1cqw of the tablet
 * they sit in, and `--spacing` is set to match, so Tailwind's spacing scale and
 * every size below grow and shrink with the tablet.
 */
const CANVAS = { "--spacing": "0.4cqw" } as React.CSSProperties;

/* Set per colour variant in globals.css. */
const INK = "var(--ink)";
const MAIN = "var(--app-main)";
const ACCENT = "var(--app-accent)";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const PATHS = {
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z",
  menu: "M5 4h14v16H5zM9 9h6M9 13h6",
  orders: "M6 7h12l1 13H5L6 7Zm3 0a3 3 0 0 1 6 0",
  people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3 5.500",
  reports: "M4 20h16M7 20v-7M12 20V6M17 20v-10",
  tables: "M3 9h18M5 9v10M19 9v10M8 5h8",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-5-2-4 1 .4 2 2 2 4Zm0 0c5 0 5-5 2-4-1 .4-2 2-2 4Z",
  delivery: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15L6 16Zm4 4.500h4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2",
  check: "m5 12.500 4.500 4.500L19 7.500",
  arrow: "M5 12h14M13 6l6 6-6 6",
  cash: "M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  card: "M3 5.500h18v13H3zM3 10h18",
  plus: "M12 5v14M5 12h14",
  apps: "M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z",
  hat: "M7 14.500a4 4 0 1 1 1.700-7.600 3.800 3.800 0 0 1 6.600 0A4 4 0 1 1 17 14.500v5H7v-5ZM7 17h10",
};

function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} {...stroke} aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

function Mark({ className }: { className: string }) {
  return <Image src="/images/shopcube-mark.png" alt="" width={128} height={128} className={className} />;
}

/* ------------------------------------------------------------------ admin */

const NAV: [keyof typeof PATHS, string][] = [
  ["dashboard", "Dashboard"],
  ["menu", "Menu"],
  ["orders", "Orders"],
  ["people", "Customers"],
  ["reports", "Reports"],
  ["tables", "Tables"],
  ["calendar", "Reservations"],
  ["gift", "Gift cards"],
  ["people", "Staff"],
  ["delivery", "Delivery"],
  ["settings", "Settings"],
];

const RECENT = [
  { who: "Table 5", id: "#A259C6", when: "13 Aug, 23:37", state: "Preparing", sum: "£29.65" },
  { who: "Table 3", id: "#84695D", when: "10 Aug, 00:55", state: "Completed", sum: "£18.95" },
  { who: "Walk-in", id: "#54E239", when: "31 Jul, 21:14", state: "Cancelled", sum: "£0.95" },
  { who: "Table 2", id: "#A06BF2", when: "18 Jul, 00:43", state: "Completed", sum: "£48.10" },
];

const STATE: Record<string, { bg: string; fg: string }> = {
  Preparing: { bg: "var(--app-accent-soft)", fg: "var(--app-accent-text)" },
  Completed: { bg: "#e4f5ed", fg: "#167650" },
  Cancelled: { bg: "#f1eef6", fg: "#746d86" },
};

const WEEK = [34, 48, 41, 60, 52, 78, 92];

export function AdminScreen() {
  return (
    <div className="absolute inset-0 flex bg-[var(--app-bg)]" style={{ ...CANVAS, color: INK }}>
      <aside className="flex w-[19.500cqw] shrink-0 flex-col border-r border-ink/8 bg-white px-4 py-6">
        <div className="flex items-center gap-2.5 px-2">
          <Mark className="h-8 w-8" />
          <span className="font-display text-[1.850cqw] font-semibold tracking-[-0.02em]">ShopCube</span>
        </div>
        <ul className="mt-7 space-y-1">
          {NAV.map(([icon, label], i) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-[1.100cqw] px-3 py-2 text-[1.450cqw] font-medium"
              style={i === 0 ? { background: INK, color: "#fff" } : { color: "color-mix(in srgb, var(--ink) 58%, transparent)" }}
            >
              <Icon name={icon} className="h-[4.500cqw] max-h-[1.800cqw] w-[1.800cqw]" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-3 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-full text-[1.400cqw] font-semibold text-white" style={{ background: MAIN }}>
            T
          </span>
          <span className="text-[1.350cqw] leading-tight">
            <span className="block font-semibold">TyMalabar</span>
            <span className="opacity-50">Store admin</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-[2.900cqw] font-semibold leading-tight tracking-[-0.025em]">Welcome back, TyMalabar</p>
            <p className="mt-1 text-[1.450cqw] opacity-55">Here’s how your store is doing</p>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[1.350cqw] font-medium">
            <Icon name="calendar" className="h-4 w-4" />
            This week
          </span>
        </div>

        <div className="mt-6 grid grid-cols-[1.550fr_1fr] gap-4">
          <div className="flex items-end justify-between rounded-[2cqw] p-6 text-white" style={{ background: `var(--app-hero)` }}>
            <div>
              <p className="text-[1.450cqw] text-white/65">Revenue</p>
              <p className="font-display mt-2 text-[4.600cqw] font-semibold leading-none tracking-[-0.035em] tabular-nums">£2,369.05</p>
            </div>
            <div className="flex h-[8.500cqw] items-end gap-1.5">
              {WEEK.map((v, i) => (
                <span key={i} className="w-[1.500cqw] rounded-[.5cqw]" style={{ height: `${v}%`, background: i === WEEK.length - 1 ? ACCENT : "rgba(255,255,255,.26)" }} />
              ))}
            </div>
          </div>
          <div className="grid grid-rows-3 gap-2.5">
            {([["orders", "Total orders", "14"], ["people", "Customers", "9"], ["people", "Staff", "4"]] as const).map(([icon, label, n]) => (
              <div key={label} className="flex items-center gap-3 rounded-[1.400cqw] border border-ink/8 bg-white px-4 py-2">
                <span className="grid h-8 w-8 place-items-center rounded-[.9cqw]" style={{ background: "var(--app-main-soft)", color: MAIN }}>
                  <Icon name={icon} className="h-4.5 w-4.5" />
                </span>
                <span className="flex-1 text-[1.450cqw] opacity-65">{label}</span>
                <span className="font-display text-[2.300cqw] font-semibold tabular-nums">{n}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-[2cqw] border border-ink/8 bg-white px-6 pb-2 pt-5">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-[1.900cqw] font-semibold tracking-[-0.015em]">Recent orders</p>
            <span className="text-[1.350cqw] font-medium" style={{ color: MAIN }}>
              View all
            </span>
          </div>
          <ul className="mt-2 flex flex-1 flex-col">
            {RECENT.map((o) => (
              <li key={o.id} className="flex flex-1 items-center gap-4 border-t border-ink/7 first:border-t-0">
                <span className="grid h-9 w-9 place-items-center rounded-[1cqw] bg-[var(--app-chip)]">
                  <Icon name={o.who === "Walk-in" ? "orders" : "tables"} className="h-4.5 w-4.5 opacity-70" />
                </span>
                <span className="w-[17cqw] text-[1.550cqw] font-semibold">
                  {o.who} <span className="ml-1 text-[1.250cqw] font-normal opacity-45">{o.id}</span>
                </span>
                <span className="flex-1 text-[1.350cqw] opacity-50">{o.when}</span>
                <span className="rounded-full px-3 py-1 text-[1.300cqw] font-medium" style={{ background: STATE[o.state].bg, color: STATE[o.state].fg }}>
                  {o.state}
                </span>
                <span className="w-[8cqw] text-right text-[1.600cqw] font-semibold tabular-nums">{o.sum}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- kitchen */

type Ticket = { who: string; id: string; mins: number; items: [number, string, string?][] };

const LANES: { name: string; tone: string; text: string; soft: string; on: string; action: string; tickets: Ticket[] }[] = [
  {
    name: "New",
    tone: ACCENT,
    text: "var(--app-accent-text)",
    soft: "var(--app-accent-soft)",
    on: "var(--app-on-accent)",
    action: "Accept",
    tickets: [
      { who: "Walk-in", id: "#E46161", mins: 1, items: [[2, "Passanda", "Very mild"], [1, "Chocolate brownie"], [1, "Mango lassi"]] },
      { who: "Table 7", id: "#B17C20", mins: 1, items: [[2, "Garlic naan"]] },
    ],
  },
  {
    name: "Confirmed",
    tone: "var(--app-second)",
    text: "var(--app-second)",
    soft: "var(--app-second-soft)",
    on: "#fff",
    action: "Start",
    tickets: [
      { who: "Walk-in", id: "#E8274D", mins: 3, items: [[1, "Saag murg", "Chicken"]] },
      { who: "Delivery", id: "#C90A3E", mins: 4, items: [[1, "Lamb biryani"], [2, "Onion bhaji"], [1, "Raita"]] },
    ],
  },
  {
    name: "Preparing",
    tone: INK,
    text: INK,
    soft: "var(--app-tint-3)",
    on: "#fff",
    action: "Mark ready",
    tickets: [
      { who: "Table 1", id: "#55625F", mins: 8, items: [[1, "Chicken tikka masala", "Hot"], [1, "Grilled chicken", "Mild"], [1, "Lamb rogan"], [3, "Pilau rice"]] },
      { who: "Collection", id: "#3D90B2", mins: 9, items: [[1, "Prawn masala", "Medium"], [1, "Peshwari naan"]] },
    ],
  },
  {
    name: "Ready",
    tone: "#167650",
    text: "#167650",
    soft: "#e4f5ed",
    on: "#fff",
    action: "Served",
    tickets: [{ who: "Table 4", id: "#7F31D8", mins: 12, items: [[2, "Samosa chaat"], [1, "Masala chai"]] },
      { who: "Walk-in", id: "#29AF6C", mins: 14, items: [[1, "Butter chicken", "Mild"], [1, "Garlic naan"], [1, "Mango lassi"]] },
    ],
  },
];

export function KitchenScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[var(--app-bg)] p-6" style={{ ...CANVAS, color: INK }}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-[1.200cqw]" style={{ background: "var(--app-accent-soft)", color: "var(--app-accent-text)" }}>
          <Icon name="hat" className="h-6 w-6" />
        </span>
        <p className="font-display text-[2.500cqw] font-semibold tracking-[-0.025em]">Kitchen display</p>
        <span className="ml-auto flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[1.450cqw] font-medium">
          <span className="h-2 w-2 rounded-full" style={{ background: ACCENT }} />
          2 new
        </span>
        <span className="rounded-full border border-ink/10 bg-white px-4 py-2 text-[1.450cqw] font-medium">8 active</span>
        <span className="flex items-center gap-2 px-2 text-[1.700cqw] font-semibold tabular-nums">14:03</span>
      </div>

      <div className="mt-5 grid min-h-0 flex-1 grid-cols-4 gap-3.5">
        {LANES.map((lane) => (
          <div key={lane.name} className="flex min-h-0 flex-col rounded-[1.800cqw] bg-ink/[0.045] p-2.5">
            <div className="flex items-center gap-2 px-2 pb-3 pt-1.5 text-[1.550cqw] font-semibold">
              <span className="h-2 w-2 rounded-full" style={{ background: lane.tone }} />
              {lane.name}
              <span className="ml-auto opacity-45 tabular-nums">{lane.tickets.length}</span>
            </div>
            <div className="space-y-2.5">
              {lane.tickets.map((t) => (
                <div key={t.id} className="rounded-[1.400cqw] bg-white p-3.5 shadow-[0_.3cqw_1cqw_-.3cqw_rgba(26,18,51,.14)]">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-[1.800cqw] font-semibold leading-tight tracking-[-0.015em]">{t.who}</p>
                      <p className="mt-0.5 text-[1.150cqw] opacity-45">{t.id}</p>
                    </div>
                    <span className="flex items-center gap-1 rounded-full px-2 py-1 text-[1.250cqw] font-semibold tabular-nums" style={{ color: lane.text, background: lane.soft }}>
                      <Icon name="clock" className="h-3 w-3" />
                      {t.mins}m
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 border-t border-ink/8 pt-3">
                    {t.items.map(([n, dish, note]) => (
                      <li key={dish} className="flex gap-2.5 text-[1.450cqw] leading-snug">
                        <span className="w-3 shrink-0 font-semibold tabular-nums" style={{ color: lane.text }}>
                          {n}
                        </span>
                        <span>
                          {dish}
                          {note && <span className="block text-[1.200cqw] opacity-50">{note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-3.5 grid place-items-center rounded-[1cqw] py-2 text-[1.350cqw] font-semibold" style={{ background: lane.tone, color: lane.on }}>
                    {lane.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- till */

const CATEGORIES = [
  { name: "Starters", n: 3 },
  { name: "Starters (veg)", n: 8 },
  { name: "Mains", n: 4 },
  { name: "Starters (non‑veg)", n: 11 },
  { name: "Traditional curry", n: 13 },
  { name: "Sides", n: 3 },
  { name: "Desserts", n: 2 },
  { name: "Specialities", n: 11 },
  { name: "Drinks", n: 3 },
  { name: "Chef’s picks", n: 9 },
  { name: "Fish & prawn", n: 6 },
];

/** Four quiet tints that repeat, so no tile shouts over the selected one. */
const TINTS = ["var(--app-tint-1)", "var(--app-tint-2)", "var(--app-tint-3)", "var(--app-tint-4)"];

const CART = [
  { name: "Chicken tikka masala", note: "Hot", sum: "£12.95" },
  { name: "Grilled chicken", note: "Mild", sum: "£11.50" },
  { name: "Lamb rogan", note: "Medium", sum: "£13.95" },
];

export function TillScreen() {
  return (
    <div className="absolute inset-0 flex bg-[var(--app-bg)]" style={{ ...CANVAS, color: INK }}>
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <Mark className="h-9 w-9" />
          <span className="text-[1.300cqw] leading-tight">
            <span className="font-display block text-[1.850cqw] font-semibold tracking-[-0.02em]">ShopCube POS</span>
            <span className="opacity-50">ABC Store</span>
          </span>
          <div className="ml-auto flex rounded-full bg-ink/6 p-1 text-[1.350cqw] font-medium">
            <span className="rounded-full px-4 py-2 text-white" style={{ background: INK }}>
              Take order
            </span>
            <span className="px-4 py-2 opacity-60">Orders</span>
            <span className="px-4 py-2 opacity-60">Apps</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-5">
          <p className="font-display text-[2.600cqw] font-semibold tracking-[-0.025em]">Categories</p>
          <span className="flex w-[26cqw] items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-[1.400cqw]">
            <Icon name="search" className="h-4 w-4 opacity-50" />
            <span className="opacity-45">Search the menu</span>
          </span>
        </div>

        <div className="mt-5 grid min-h-0 flex-1 grid-cols-4 grid-rows-3 gap-3">
          {CATEGORIES.map((c, i) => (
            <div
              key={c.name}
              className="flex flex-col justify-between rounded-[1.600cqw] p-4"
              style={i === 0 ? { background: MAIN, color: "#fff" } : { background: TINTS[i % TINTS.length] }}
            >
              <span className="font-display text-[1.700cqw] font-semibold leading-tight tracking-[-0.015em]">{c.name}</span>
              <span className="text-[1.300cqw] opacity-60">{c.n} items</span>
            </div>
          ))}
          <div className="grid place-items-center rounded-[1.600cqw] border border-dashed border-ink/20 text-[1.350cqw] font-medium">
            <span className="flex items-center gap-2 opacity-60">
              <Icon name="plus" className="h-4 w-4" />
              Misc item
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-[1.300cqw] font-medium">
          <span className="mr-2 opacity-55">30 active</span>
          {["Table 1", "Table 4", "Walk-in", "Collection", "Table 7"].map((t, i) => (
            <span key={t} className="flex items-center gap-2 rounded-full border border-ink/8 bg-white px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: i % 2 ? MAIN : ACCENT }} />
              {t}
            </span>
          ))}
        </div>
      </div>

      <aside className="flex w-[31cqw] shrink-0 flex-col border-l border-ink/8 bg-white p-6">
        <div className="flex items-center justify-between">
          <p className="font-display text-[2cqw] font-semibold tracking-[-0.02em]">Table 1</p>
          <span className="text-[1.400cqw] font-medium opacity-55 tabular-nums">1:59 pm</span>
        </div>
        <div className="mt-4 grid grid-cols-4 rounded-full bg-ink/6 p-1 text-center text-[1.200cqw] font-medium">
          <span className="rounded-full bg-white py-2 shadow-[0_.2cqw_.6cqw_rgba(26,18,51,.12)]">Dine in</span>
          {["Collect", "Delivery", "Walk-in"].map((t) => (
            <span key={t} className="py-2 opacity-55">
              {t}
            </span>
          ))}
        </div>

        <ul className="mt-5 space-y-4">
          {CART.map((c) => (
            <li key={c.name} className="flex items-center gap-3 text-[1.450cqw]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[.8cqw] bg-[var(--app-main-soft)] text-[1.300cqw] font-semibold" style={{ color: MAIN }}>
                1
              </span>
              <span className="flex-1 leading-tight">
                <span className="block font-medium">{c.name}</span>
                <span className="text-[1.200cqw] opacity-50">{c.note}</span>
              </span>
              <span className="font-semibold tabular-nums">{c.sum}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <p className="flex items-center gap-2 text-[1.350cqw] font-medium" style={{ color: MAIN }}>
            <Icon name="gift" className="h-4 w-4" />
            Apply gift card
          </p>
          <div className="mt-4 flex items-baseline justify-between border-t border-ink/8 pt-4">
            <span className="text-[1.500cqw] opacity-60">Total</span>
            <span className="font-display text-[3cqw] font-semibold leading-none tracking-[-0.03em] tabular-nums">£38.40</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-[1.400cqw] font-medium">
            <span className="flex items-center justify-center gap-2 rounded-[1.100cqw] border border-ink/12 py-2.5">
              <Icon name="cash" className="h-4 w-4" />
              Cash
            </span>
            <span className="flex items-center justify-center gap-2 rounded-[1.100cqw] border-2 py-2.5" style={{ borderColor: MAIN, color: MAIN }}>
              <Icon name="card" className="h-4 w-4" />
              Card
            </span>
          </div>
          <span className="mt-2.5 grid place-items-center rounded-[1.100cqw] py-3.5 text-[1.550cqw] font-semibold" style={{ background: ACCENT, color: "var(--app-on-accent)" }}>
            Place order
          </span>
        </div>
      </aside>
    </div>
  );
}
