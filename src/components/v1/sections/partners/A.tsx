import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PARTNERS = [
  {
    kicker: "Programme 01",
    title: "Consultants",
    text: "For food safety, hospitality and retail specialists advising operators on compliance, launches and day-to-day operations.",
    cta: "Join as a consultant",
    href: "https://www.shopcube.co.uk/partners/consultants",
  },
  {
    kicker: "Programme 02",
    title: "Vendors & suppliers",
    text: "For wholesale grocery and food suppliers — rice companies, dry-goods merchants and produce wholesalers — selling directly to hospitality businesses.",
    cta: "Join as a vendor",
    href: "https://www.shopcube.co.uk/partners/vendors",
  },
];

function Connector({ flip = false }: { flip?: boolean }) {
  return (
    <span className="relative hidden h-px flex-1 lg:block" aria-hidden>
      <span className="absolute inset-0 border-t border-dashed border-white/20" />
      <span
        className="flow-dot absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-orange"
        style={{ animationDelay: flip ? "0.8s" : "0s" }}
      />
    </span>
  );
}

function Hub() {
  return (
    <div className="relative grid place-items-center">
      <span className="absolute h-[150px] w-[150px] rounded-full border border-white/10 orbit" style={{ borderStyle: "dashed", "--orbit-dur": "60s" } as React.CSSProperties} />
      <span className="absolute h-[190px] w-[190px] rounded-full border border-white/[0.06]" />
      <span className="relative grid h-[108px] w-[108px] place-items-center rounded-full bg-white">
        <Image src="/images/shopcube-mark.png" alt="" width={256} height={256} className="h-10 w-10" />
        <span className="font-display mt-1.5 text-[12px] font-semibold text-ink">ShopCube</span>
      </span>
    </div>
  );
}

/** The partner programmes ShopCube actually runs, with the platform at the centre. */
export function Partners() {
  return (
    <section id="partners" className="bg-ink py-20 text-white md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Partner network"
          title={
            <>
              Better hospitality technology,{" "}
              <span className="text-white/45">together.</span>
            </>
          }
          lede="ShopCube works with the people already in the room when a venue opens, changes hands or gets its compliance in order."
          tone="dark"
          align="center"
          className="mx-auto text-center"
        />

        <Reveal className="mt-14 lg:mt-16">
          <div className="reveal-group flex flex-col items-center gap-8 lg:flex-row lg:gap-0">
            <div className="w-full rounded-[26px] border border-white/12 bg-white/[0.03] p-7 lg:max-w-[340px]">
              <p className="label-caps text-orange">{PARTNERS[0].kicker}</p>
              <h3 className="font-display mt-3 text-[24px] font-semibold tracking-[-0.02em]">{PARTNERS[0].title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/60">{PARTNERS[0].text}</p>
              <a href={PARTNERS[0].href} className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-orange">
                {PARTNERS[0].cta}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>

            <Connector />
            <div className="shrink-0 px-6">
              <Hub />
            </div>
            <Connector flip />

            <div className="w-full rounded-[26px] border border-white/12 bg-white/[0.03] p-7 lg:max-w-[340px]">
              <p className="label-caps text-orange">{PARTNERS[1].kicker}</p>
              <h3 className="font-display mt-3 text-[24px] font-semibold tracking-[-0.02em]">{PARTNERS[1].title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/60">{PARTNERS[1].text}</p>
              <a href={PARTNERS[1].href} className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-orange">
                {PARTNERS[1].cta}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 text-center" delay={120}>
          <a href="https://www.shopcube.co.uk/partners" className="btn btn-orange">
            Become a ShopCube partner
          </a>
          <p className="mx-auto mt-6 max-w-[520px] text-[13.5px] leading-relaxed text-white/45">
            These are the partner programmes ShopCube runs today. Anything beyond them is a conversation
            rather than a published partnership.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
