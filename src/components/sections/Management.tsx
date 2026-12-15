"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useVariant } from "@/components/variant/variantStore";
import { ManagementB } from "./b/ManagementB";

const BARS = [38, 52, 46, 70, 64, 88, 58];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STAFF = [
  { name: "Front of house", role: "Cashier · Waiter", perm: "Orders, payments" },
  { name: "Kitchen", role: "Chef · Kitchen staff", perm: "Kitchen display" },
  { name: "Manager", role: "Shift lead", perm: "Staff, refunds, reports" },
  { name: "Owner", role: "Administrator", perm: "Everything" },
];
const TEMPS = [
  { unit: "Walk-in fridge", reading: "3.2°C", ok: true },
  { unit: "Freezer", reading: "−18.4°C", ok: true },
  { unit: "Display chiller", reading: "4.9°C", ok: true },
];

const POINTS = [
  { title: "Sales reports", text: "Daily, weekly and by channel." },
  { title: "Business performance", text: "Orders, averages and trends over time." },
  { title: "Staff management", text: "Roles and schedules in one place." },
  { title: "Permissions", text: "Who can do what, by role." },
  { title: "Food safety", text: "Checks and temperature records." },
  { title: "Operational visibility", text: "What is happening, as it happens." },
];

/** Illustrative dashboard built in the DOM (no real figures). */
function DashboardMock() {
  return (
    <div className="rounded-[var(--radius-surface)] border border-ink/8 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] lg:p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-caps text-muted">Overview · This week</p>
          <p className="font-display mt-1 text-[22px] font-semibold text-ink">Sales by day</p>
        </div>
        <span className="rounded-full bg-surface px-3 py-1 text-[12px] font-medium text-ink/70">Illustrative</span>
      </div>
      <div className="mt-6 flex h-40 items-end gap-2.5">
        {BARS.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={`w-full rounded-t-[6px] ${i === 5 ? "bg-orange" : "bg-ink/80"}`}
              style={{ height: `${h}%` }}
            />
            <span className="text-[11px] text-muted">{DAYS[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl bg-surface p-4">
          <p className="label-caps text-muted">Staff &amp; permissions</p>
          <ul className="mt-3 divide-y divide-ink/8">
            {STAFF.map((s) => (
              <li key={s.name} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-[13.5px] font-medium text-ink">{s.name}</p>
                  <p className="text-[12px] text-muted">{s.role}</p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] text-ink/70">{s.perm}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-surface p-4">
          <p className="label-caps text-muted">Food safety · Temperatures</p>
          <ul className="mt-3 divide-y divide-ink/8">
            {TEMPS.map((t) => (
              <li key={t.unit} className="flex items-center justify-between py-2.5">
                <p className="text-[13.5px] font-medium text-ink">{t.unit}</p>
                <span className="flex items-center gap-2 text-[13px] text-ink/80">
                  <span className="h-2 w-2 rounded-full bg-[#2fbf71]" />
                  {t.reading}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-muted">Last check recorded 08:10 · All within range</p>
        </div>
      </div>
    </div>
  );
}

function ManagementA() {
  return (
    <section id="management" className="bg-surface-warm py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Business management"
          title="Understand your business. Stay in control."
        />
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <DashboardMock />
          </Reveal>
          <Reveal delay={140}>
            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p.title}>
                  <span className="block h-[2px] w-8 bg-orange" />
                  <h3 className="font-display mt-3 text-[19px] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Management() {
  return useVariant() === "b" ? <ManagementB /> : <ManagementA />;
}
