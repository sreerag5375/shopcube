import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import {
  ArrowRight,
  Check,
  CtaPanel,
  Heading,
  IconTile,
  Tablet,
} from "@/components/site/blocks";
import {
  AdminScreen,
  TillScreen,
} from "@/components/v2/sections/ProductScreens";
import { PRODUCTS, SHOW_PRICING, productHref, type Product } from "@/lib/site";

/** Only the ten products exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | ShopCube`, description: p.text } : {};
}

/** The product's photo where the landing page has one; otherwise the drawn screen it lives in. */
function Visual({ p }: { p: Product }) {
  if (p.img) {
    return (
      <div className="tile relative aspect-[5/4] w-full shadow-[0_40px_80px_-40px_rgba(20,14,40,.45)]">
        <Image
          src={p.img}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
          style={{ objectPosition: p.focus }}
        />
      </div>
    );
  }
  return p.slug === "staff" ? (
    <Tablet label="ShopCube POS till, where each team member signs in with their own PIN">
      <TillScreen />
    </Tablet>
  ) : (
    <Tablet label="ShopCube admin dashboard with revenue, orders, customers and staff">
      <AdminScreen />
    </Tablet>
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = PRODUCTS.filter((x) => x.slug !== p.slug);

  return (
    <>
      <PageHero
        back={{ href: "/services", label: "All services" }}
        title={`${p.name}.`}
        muted={p.tagline}
        lede={p.text}
        actions={
          <>
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Get a demo
            </Link>
            {SHOW_PRICING && (
              <Link href="/#pricing" className="btn btn-secondary">
                View pricing
              </Link>
            )}
          </>
        }
        visual={
          <Reveal>
            <Visual p={p} />
          </Reveal>
        }
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <IconTile name={p.slug} size="lg" />
            <div className="mt-7">
              <Heading
                title={`${p.name} in ShopCube.`}
                muted="What's included."
              />
            </div>
          </div>
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="grid gap-4 sm:grid-cols-2"
          >
            {p.included.map((item) => (
              <li
                key={item}
                className="flex gap-4 rounded-[24px] border border-ink/8 bg-canvas p-6"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange text-on-accent">
                  <Check size={15} />
                </span>
                <span className="text-pretty pt-1 text-[16px] font-medium leading-snug text-ink">
                  {item}
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaPanel
        title={`See ${p.name} running in ShopCube.`}
        text={`${p.name} isn't a bolt-on — it's part of one synced platform with your till, your ordering site, and your back office. Get in touch and we'll walk you through it.`}
        secondary={SHOW_PRICING ? { href: "/#pricing", label: "View pricing" } : undefined}
      />

      <section className="bg-canvas pb-24 lg:pb-32">
        <div className="container-x">
          <Heading title="Everything else your business runs on." />
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="mt-10 flex flex-wrap gap-3"
          >
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={productHref(o.slug)}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-white py-2.5 pl-4 pr-5 text-[15px] font-medium text-ink transition-colors hover:border-ink/30"
                >
                  {o.name}
                  <span className="text-ink/40 transition-colors group-hover:text-orange">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/hardware"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-2.5 pl-4 pr-5 text-[15px] font-medium text-white"
              >
                Hardware
                <span className="text-white/50 transition-colors group-hover:text-orange">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </li>
          </Reveal>
        </div>
      </section>
    </>
  );
}
