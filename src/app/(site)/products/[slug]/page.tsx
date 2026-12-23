import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import {
  ArrowRight,
  CtaPanel,
  Heading,
  Icon,
  IconTile,
  Tablet,
} from "@/components/site/blocks";
import { FlowColumn, Stage, TONES } from "@/components/site/visuals";
import {
  PRODUCT_VISUALS,
  ProductPicture,
} from "@/components/site/ProductDiagram";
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
  const visual = PRODUCT_VISUALS[p.slug];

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

      {/* how it works, as a picture: the drawn screen beside the steps */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <Reveal>
            <Stage className="min-h-[380px] sm:min-h-[460px]">
              <ProductPicture slug={p.slug} />
            </Stage>
          </Reveal>
          <div>
            <Heading title="How it works." />
            <div className="mt-10">
              <FlowColumn steps={visual.steps} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className="container-x">
          <Heading title={`${p.name} in ShopCube.`} muted="What's included." />
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {p.included.map((item, i) => (
              <li
                key={item}
                className="flex h-full flex-col rounded-[28px] border border-ink/8 bg-white p-6 lg:p-7"
              >
                <IconTile name={visual.icons[i]} tone={TONES[i % 3]} size="lg" />
                <p className="font-display mt-6 text-pretty text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                  {item}
                </p>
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
                  <span className="text-ink/55">
                    <Icon name={o.slug} size={17} />
                  </span>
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
