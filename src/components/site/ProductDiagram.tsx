import { Icon } from "@/components/site/blocks";
import { BrowserFrame, PhoneFrame, Tick, type FlowStep } from "@/components/site/visuals";

/**
 * How each product works, as a picture: the steps an order, a payment or a
 * shift goes through, the icon for each thing it includes, and one small drawn
 * screen. Labels are shortened from the product's own copy in `site.ts`; the
 * figures inside the drawn screens are samples, like the landing page's screens.
 */
export const PRODUCT_VISUALS: Record<string, { steps: FlowStep[]; icons: string[] }> = {
  pos: {
    steps: [
      { icon: "bag", label: "An order comes in", note: "Dine-in, takeaway, delivery or pre-order" },
      { icon: "pos", label: "It's rung up at the till", note: "Tables, split bills, quick-cash and card" },
      { icon: "chef", label: "The kitchen gets its ticket", note: "KOT printing, instantly" },
    ],
    icons: ["table", "hardware-setup", "offline", "qr"],
  },
  payments: {
    steps: [
      { icon: "bag", label: "A customer pays", note: "On your website, at the till or at the kiosk" },
      { icon: "payments", label: "Stripe takes the payment", note: "A direct, PCI-compliant integration" },
      { icon: "bank", label: "It comes to you", note: "No aggregator taking a cut on the way" },
    ],
    icons: ["sync", "payments", "percent", "shield"],
  },
  website: {
    steps: [
      { icon: "sliders", label: "Update a menu or price once", note: "In ShopCube" },
      { icon: "sync", label: "It syncs instantly", note: "Across your website and till" },
      { icon: "globe", label: "Customers order on your domain", note: "Mobile checkout with Stripe" },
    ],
    icons: ["globe", "sync", "phone", "qr"],
  },
  kiosk: {
    steps: [
      { icon: "kiosk", label: "Browse", note: "Customers start without waiting on staff" },
      { icon: "sliders", label: "Customise and pay", note: "Modifiers and upsell prompts built in" },
      { icon: "chef", label: "Straight to the kitchen", note: "The order lands in the kitchen queue" },
    ],
    icons: ["kiosk", "chef", "sliders", "hardware"],
  },
  invoices: {
    steps: [
      { icon: "bag", label: "A sale is made", note: "Any order, any channel" },
      { icon: "invoices", label: "The invoice writes itself", note: "Itemised and VAT-ready" },
      { icon: "export", label: "Find it or export it", note: "Searchable in the back office" },
    ],
    icons: ["invoices", "percent", "search", "export"],
  },
  marketing: {
    steps: [
      { icon: "tag", label: "Create an offer", note: "Or update your menu and deals" },
      { icon: "customer-directory", label: "It reaches past customers", note: "People who have ordered from you before" },
      { icon: "bag", label: "They order direct", note: "No aggregator ad spend" },
    ],
    icons: ["marketing", "sync", "percent", "star"],
  },
  loyalty: {
    steps: [
      { icon: "loyalty", label: "Sell a gift card", note: "Online or at the till" },
      { icon: "sync", label: "The balance stays in sync", note: "In real time, everywhere" },
      { icon: "star", label: "Regulars are recognised", note: "At checkout, from their order history" },
    ],
    icons: ["loyalty", "sync", "star", "phone"],
  },
  "customer-directory": {
    steps: [
      { icon: "bag", label: "A customer orders", note: "At any site you run" },
      { icon: "customer-directory", label: "One record is kept", note: "Details, order history and preferences" },
      { icon: "marketing", label: "Your tools use it", note: "It feeds marketing and loyalty" },
    ],
    icons: ["multi-site", "document", "search", "marketing"],
  },
  staff: {
    steps: [
      { icon: "keypad", label: "Staff enter their PIN", note: "One login across every branch" },
      { icon: "shield", label: "Their role sets what opens", note: "Front of house, kitchen or manager" },
      { icon: "document", label: "Activity is logged", note: "By staff member" },
    ],
    icons: ["keypad", "shield", "multi-site", "document"],
  },
  payroll: {
    steps: [
      { icon: "keypad", label: "A PIN login clocks in", note: "No separate time clock" },
      { icon: "payroll", label: "Hours add up", note: "Per site and per role" },
      { icon: "export", label: "Timesheets export", note: "Ready for payroll processing" },
    ],
    icons: ["keypad", "payroll", "export", "hardware"],
  },
};

/* ------------------------------------------------------------- small parts */

const MAIN = "var(--app-main)";
const ACCENT = "var(--app-accent)";
const LINE = "var(--fill-line, var(--orange))";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[20px] bg-white p-4 shadow-[0_30px_60px_-36px_rgba(26,18,51,.5)] ring-1 ring-ink/6 ${className}`}>{children}</div>;
}

/** A grey bar standing in for a line of text in a drawn screen. */
function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-ink/10 ${className}`} style={{ width: w }} aria-hidden />;
}

function Pill({ children, on = false }: { children: React.ReactNode; on?: boolean }) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[11px] font-medium"
      style={on ? { background: MAIN, color: "#fff" } : { background: "var(--app-chip)", color: "color-mix(in srgb, var(--ink) 70%, transparent)" }}
    >
      {children}
    </span>
  );
}

function Badge({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-ink py-1.5 pl-2 pr-3.5 text-[12px] font-medium text-white shadow-[0_16px_30px_-16px_rgba(26,18,51,.7)]">
      <span className="grid h-5 w-5 place-items-center rounded-full" style={{ background: "var(--step, var(--orange))", color: "var(--on-step, var(--on-accent))" }}>
        <Icon name={icon} size={12} />
      </span>
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- screens */

function PosPicture() {
  const tables = [1, 0, 1, 0, 0, 1];
  return (
    <div className="relative mb-12 w-full max-w-[440px]">
      <Card>
        <div className="flex flex-wrap gap-1.5">
          <Pill on>Dine-in</Pill>
          <Pill>Takeaway</Pill>
          <Pill>Delivery</Pill>
          <Pill>Pre-order</Pill>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {tables.map((busy, i) => (
            <div
              key={i}
              className="rounded-[12px] px-3 py-3"
              style={{ background: busy ? "var(--app-accent-soft)" : "var(--app-chip)" }}
            >
              <p className="font-display text-[14px] font-semibold text-ink">T{i + 1}</p>
              <p className="mt-0.5 text-[10.5px]" style={{ color: busy ? "var(--app-accent-text)" : "color-mix(in srgb, var(--ink) 50%, transparent)" }}>
                {busy ? "Open bill" : "Free"}
              </p>
            </div>
          ))}
        </div>
      </Card>
      {/* the ticket the kitchen printer cuts */}
      <div className="absolute -bottom-16 -right-2 w-[150px] rotate-[4deg] rounded-[6px] bg-white p-3 shadow-[0_24px_40px_-22px_rgba(26,18,51,.6)] ring-1 ring-ink/8 sm:-right-6">
        <p className="text-[10px] font-semibold tracking-[0.02em] text-ink">Kitchen ticket</p>
        <p className="text-[10px] text-ink/55">Table 3 · Dine-in</p>
        <div className="mt-2 space-y-1.5 border-t border-dashed border-ink/20 pt-2">
          <Bar w="80%" />
          <Bar w="62%" />
          <Bar w="70%" />
        </div>
      </div>
      <div className="absolute -top-4 left-4">
        <Badge icon="offline">Keeps taking orders offline</Badge>
      </div>
    </div>
  );
}

function PaymentsPicture() {
  const nodes = [
    { icon: "bag", label: "Customer" },
    { icon: "payments", label: "Stripe" },
    { icon: "bank", label: "You" },
  ];
  return (
    <div className="w-full max-w-[440px]">
      <div className="flex items-center justify-between">
        {nodes.map((n, i) => (
          <div key={n.label} className="contents">
            <div className="text-center">
              <span
                className="mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-white shadow-[0_24px_40px_-24px_rgba(26,18,51,.55)] ring-1 ring-ink/6"
                style={{ color: i === 1 ? MAIN : "var(--ink)" }}
              >
                <Icon name={n.icon} size={26} />
              </span>
              <p className="mt-2.5 text-[13px] font-medium text-ink">{n.label}</p>
            </div>
            {i < nodes.length - 1 && (
              <svg viewBox="0 0 80 12" className="mb-7 h-3 w-0 min-w-0 flex-1 px-2" preserveAspectRatio="none" aria-hidden>
                <path d="M0 6h80" stroke={MAIN} strokeWidth="2" className="dash-flow" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <Card className="mt-8 flex items-center gap-5">
        <p className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em] text-ink">0%</p>
        <div>
          <p className="text-[15px] font-semibold leading-snug text-ink">ShopCube commission per order</p>
          <p className="mt-1 text-[12.5px] leading-snug text-muted">Just Stripe&apos;s standard processing fees.</p>
        </div>
      </Card>
    </div>
  );
}

function MenuTiles({ n = 4 }: { n?: number }) {
  const tints = ["var(--app-tint-1)", "var(--app-tint-2)", "var(--app-tint-4, var(--app-tint-1))", "var(--app-chip)"];
  return (
    <div className="grid grid-cols-2 gap-2">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="rounded-[10px] p-2.5" style={{ background: tints[i % 4] }}>
          <span className="block h-8 rounded-[6px] bg-white/70" aria-hidden />
          <Bar w="70%" className="mt-2" />
          <Bar w="36%" className="mt-1.5 !bg-ink/20" />
        </div>
      ))}
    </div>
  );
}

function WebsitePicture() {
  return (
    <div className="relative w-full max-w-[440px] pb-10">
      <BrowserFrame url="orders.yourbusiness.com" label="A branded ordering site on the business's own domain">
        <div className="flex items-center justify-between">
          <Bar w="34%" className="!h-3 !bg-ink/70" />
          <span className="rounded-full px-3 py-1 text-[11px] font-medium text-white" style={{ background: MAIN }}>
            Basket
          </span>
        </div>
        <div className="mt-3">
          <MenuTiles />
        </div>
      </BrowserFrame>
      <div className="absolute -bottom-0 right-3 flex items-center gap-2 sm:right-6">
        <Badge icon="sync">In sync with the till</Badge>
      </div>
    </div>
  );
}

function KioskPicture() {
  return (
    <div className="w-[210px] max-w-full">
      <div className="rounded-[22px] bg-(--app-bezel) p-2 shadow-[0_40px_70px_-34px_rgba(26,18,51,.6)]" role="img" aria-label="A self-service kiosk screen with menu items, extras and a pay button">
        <div className="rounded-[15px] bg-white p-3">
          <p className="font-display text-[14px] font-semibold text-ink">Order here</p>
          <div className="mt-2.5">
            <MenuTiles />
          </div>
          <p className="mt-3 text-[11px] text-ink/55">Add extras?</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <Pill on>Cheese</Pill>
            <Pill>Large</Pill>
            <Pill>Drink</Pill>
          </div>
          <span className="mt-3 block rounded-full py-2 text-center text-[12px] font-semibold" style={{ background: ACCENT, color: "var(--app-on-accent)" }}>
            Pay
          </span>
        </div>
      </div>
      <span className="mx-auto block h-12 w-10 bg-(--app-bezel)" aria-hidden />
      <span className="mx-auto block h-2.5 w-32 rounded-full bg-(--app-bezel)" aria-hidden />
    </div>
  );
}

function InvoicesPicture() {
  const rows = [
    ["Subtotal", "£32.00"],
    ["VAT (20%)", "£6.40"],
  ];
  return (
    <div className="relative w-full max-w-[330px]">
      <span className="absolute inset-x-5 -top-3 h-10 rounded-[16px] bg-white/60" aria-hidden />
      <Card className="relative !p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">Invoice</p>
            <p className="text-[11.5px] tabular-nums text-ink/50">Order #1042</p>
          </div>
          <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "var(--app-main-soft)", color: MAIN }}>
            VAT-ready
          </span>
        </div>
        <div className="mt-5 space-y-3 border-y border-ink/8 py-4">
          {["64%", "48%", "56%"].map((w, i) => (
            <div key={i} className="flex items-center justify-between">
              <Bar w={w} />
              <Bar w="14%" className="!bg-ink/20" />
            </div>
          ))}
        </div>
        <dl className="mt-4 space-y-1.5 text-[13px]">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between text-ink/65">
              <dt>{k}</dt>
              <dd className="tabular-nums">{v}</dd>
            </div>
          ))}
          <div className="flex justify-between pt-1.5 text-[16px] font-semibold text-ink">
            <dt>Total</dt>
            <dd className="font-display tabular-nums">£38.40</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}

function MarketingPicture() {
  return (
    <div className="w-full max-w-[420px]">
      <Card className="mx-auto max-w-[280px] !p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[12px]" style={{ background: "var(--tile-main, var(--app-main))", color: "var(--on-tile-main, #fff)" }}>
            <Icon name="tag" size={20} />
          </span>
          <div>
            <p className="font-display text-[15px] font-semibold text-ink">This week&apos;s offer</p>
            <p className="text-[11.5px] text-ink/55">Sent to past customers</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <Bar w="92%" />
          <Bar w="70%" />
        </div>
      </Card>
      <svg viewBox="0 0 420 70" className="h-[70px] w-full" fill="none" aria-hidden>
        {[70, 210, 350].map((x) => (
          <path key={x} d={`M210 0 C210 40 ${x} 30 ${x} 70`} stroke={MAIN} strokeWidth="2" className="dash-flow" />
        ))}
      </svg>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-[16px] bg-white p-3 text-center shadow-[0_24px_40px_-28px_rgba(26,18,51,.5)] ring-1 ring-ink/6">
            <span className="mx-auto grid h-9 w-9 place-items-center rounded-full text-ink" style={{ background: "var(--tile-accent, var(--app-accent-soft))" }}>
              <Icon name="staff" size={17} />
            </span>
            <Bar w="70%" className="mx-auto mt-2.5" />
            <p className="mt-2 text-[11px] font-medium" style={{ color: MAIN }}>
              Orders again
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoyaltyPicture() {
  return (
    <div className="w-full max-w-[360px]">
      <div
        className="relative aspect-[1.6] overflow-hidden rounded-[24px] p-6 text-ink shadow-[0_40px_70px_-36px_rgba(26,18,51,.6)]"
        style={{ background: "var(--tile-main, var(--app-main))", color: "var(--on-tile-main, #fff)" }}
        role="img"
        aria-label="A gift card with its balance"
      >
        <span className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/20" aria-hidden />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="font-display text-[18px] font-semibold tracking-[-0.02em]">Gift card</p>
            <Icon name="loyalty" size={24} />
          </div>
          <div>
            <p className="text-[12px] opacity-75">Balance</p>
            <p className="font-display text-[38px] font-semibold leading-none tracking-[-0.03em] tabular-nums">£25.00</p>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {["Online store", "At the till"].map((w) => (
          <Card key={w} className="flex items-center gap-2.5 !p-3.5">
            <Tick size={20} />
            <div>
              <p className="text-[13px] font-semibold text-ink">{w}</p>
              <p className="text-[11px] text-ink/55">Sell and redeem</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DirectoryPicture() {
  const rows = [
    { icon: "bag", label: "Order history" },
    { icon: "mail", label: "Contact details" },
    { icon: "star", label: "Preferences" },
  ];
  return (
    <div className="relative w-full max-w-[350px]">
      <span className="absolute inset-x-8 -top-5 h-12 rounded-[18px] bg-white/45" aria-hidden />
      <span className="absolute inset-x-4 -top-2.5 h-12 rounded-[18px] bg-white/70" aria-hidden />
      <Card className="relative !p-5">
        <div className="flex items-center gap-3 rounded-full bg-surface px-3.5 py-2 text-ink/50">
          <Icon name="search" size={15} />
          <span className="text-[12.5px]">Search customers</span>
        </div>
        <div className="mt-4 flex items-center gap-3.5">
          <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: "var(--tile-main, var(--app-main))", color: "var(--on-tile-main, #fff)" }}>
            <Icon name="staff" size={22} />
          </span>
          <div className="flex-1 space-y-2">
            <Bar w="56%" className="!h-2.5 !bg-ink/70" />
            <Bar w="38%" />
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center gap-3 rounded-[12px] bg-surface px-3 py-2.5 text-[13px] font-medium text-ink">
              <span style={{ color: MAIN }}>
                <Icon name={r.icon} size={16} />
              </span>
              {r.label}
              <Bar w="22%" className="ml-auto" />
            </li>
          ))}
        </ul>
      </Card>
      <div className="absolute -bottom-4 right-4">
        <Badge icon="multi-site">Shared across every site</Badge>
      </div>
    </div>
  );
}

function StaffPicture() {
  const roles = [
    { name: "Front of house", icon: "pos" },
    { name: "Kitchen", icon: "chef" },
    { name: "Manager", icon: "admin" },
  ];
  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-5 sm:flex-row sm:items-stretch">
      <Card className="w-[170px] shrink-0 !p-5 text-center">
        <p className="text-[12px] font-medium text-ink/60">Enter PIN</p>
        <div className="mt-2.5 flex justify-center gap-2">
          {[1, 1, 1, 0].map((on, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: on ? MAIN : "color-mix(in srgb, var(--ink) 15%, transparent)" }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
            <span key={k} className="font-display grid aspect-square place-items-center rounded-full bg-surface text-[13px] font-semibold tabular-nums text-ink">
              {k}
            </span>
          ))}
        </div>
      </Card>
      <ul className="flex w-full flex-1 flex-col justify-center gap-2.5">
        {roles.map((r, i) => (
          <li key={r.name} className="flex items-center gap-3 rounded-[16px] bg-white px-4 py-3 shadow-[0_24px_40px_-30px_rgba(26,18,51,.5)] ring-1 ring-ink/6">
            <span className="grid h-9 w-9 place-items-center rounded-[11px]" style={{ background: i === 1 ? "var(--tile-accent, var(--app-accent-soft))" : "var(--app-main-soft)", color: i === 1 ? "var(--ink)" : MAIN }}>
              <Icon name={r.icon} size={18} />
            </span>
            <span className="text-[14px] font-semibold text-ink">{r.name}</span>
            <span className="ml-auto text-ink/35">
              <Icon name="shield" size={17} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PayrollPicture() {
  const days = [
    ["Mon", 0.7],
    ["Tue", 0.55],
    ["Wed", 0.8],
    ["Thu", 0.62],
    ["Fri", 1],
    ["Sat", 0.9],
    ["Sun", 0.3],
  ] as const;
  return (
    <Card className="w-full max-w-[400px] !p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">Hours this week</p>
          <p className="text-[12px] text-ink/55">From till logins</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-[12px] font-medium text-ink">
          <Icon name="export" size={13} /> Export
        </span>
      </div>
      <div className="mt-6 flex h-[130px] items-end gap-2.5">
        {days.map(([d, f]) => (
          <div key={d} className="flex h-full flex-1 flex-col justify-end gap-2">
            <div className="grow-y w-full rounded-[8px]" style={{ height: `${f * 100}%`, background: LINE }} />
            <span className="text-center text-[11px] text-ink/55">{d}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {["Clocked in", "Clocked out"].map((l, i) => (
          <div key={l} className="flex items-center gap-2.5 rounded-[12px] bg-surface px-3 py-2.5">
            <span style={{ color: i ? ACCENT : MAIN }}>
              <Icon name="payroll" size={16} />
            </span>
            <span className="text-[12.5px] font-medium text-ink">{l}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

const PICTURES: Record<string, () => React.ReactNode> = {
  pos: PosPicture,
  payments: PaymentsPicture,
  website: WebsitePicture,
  kiosk: KioskPicture,
  invoices: InvoicesPicture,
  marketing: MarketingPicture,
  loyalty: LoyaltyPicture,
  "customer-directory": DirectoryPicture,
  staff: StaffPicture,
  payroll: PayrollPicture,
};

/** The drawn screen for a product. */
export function ProductPicture({ slug }: { slug: string }) {
  const Picture = PICTURES[slug] ?? PosPicture;
  return <Picture />;
}

/** A small phone for the ordering site, used where a product meets the customer. */
export function OrderingPhone() {
  return (
    <PhoneFrame label="The branded ordering site on a customer's phone">
      <p className="text-[11px] text-ink/50">orders.yourbusiness.com</p>
      <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">Menu</p>
      <div className="mt-3">
        <MenuTiles />
      </div>
      <div className="mt-3 flex items-center justify-between rounded-full px-4 py-2.5 text-[12.5px] font-semibold" style={{ background: ACCENT, color: "var(--app-on-accent)" }}>
        View basket
        <Icon name="bag" size={15} />
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink/55">
        <Icon name="qr" size={13} /> Table QR or delivery
      </p>
    </PhoneFrame>
  );
}
