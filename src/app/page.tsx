import type { Metadata } from "next";
import Image from "next/image";
import { MotionRoot } from "@/components/ui/MotionRoot";

export const metadata: Metadata = {
  title: "ShopCube website design",
  description: "Two designs for the new ShopCube landing page.",
};

/** The previews are screenshots of each page's first screen, 1440 by 900. */
const VARIANTS = [
  {
    name: "Variant 1",
    text: "Opens with a photo of a working café.",
    href: "/variant-1",
    img: "/images/preview-variant-1.jpg",
  },
  {
    name: "Variant 2",
    text: "Opens with an animated 3D café.",
    href: "/variant-2",
    img: "/images/preview-variant-2.jpg",
  },
];

/** The first thing a reviewer sees: pick a design and open it. */
export default function ChooseDesign() {
  return (
    <main className="flex min-h-dvh flex-col justify-center bg-surface py-12 lg:py-14">
      <MotionRoot />
      <div className="container-x">
        <header className="reveal-group text-center">
          <Image src="/images/shopcube-logo.png" alt="ShopCube" width={1100} height={250} priority className="mx-auto h-[40px] w-auto" />
          <h1 className="font-display heading-tight mt-8 text-[36px] font-semibold text-ink sm:text-[46px] lg:text-[54px]">
            ShopCube website design
          </h1>
        </header>

        <ul className="reveal-group mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {VARIANTS.map((v) => (
            <li key={v.name}>
              {/* a new tab, so this page stays open for comparing */}
              <a
                href={v.href}
                target="_blank"
                rel="noopener"
                className="group block overflow-hidden rounded-[28px] border border-ink/10 bg-white p-3 transition-[box-shadow,border-color] duration-500 hover:border-orange/50 hover:shadow-[0_34px_70px_-40px_rgba(0,0,0,.45)]"
              >
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[18px] border border-ink/8 bg-surface-warm">
                  <Image
                    src={v.img}
                    alt={`First screen of ${v.name}`}
                    fill
                    priority
                    sizes="(min-width:1024px) 560px, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-col gap-5 px-3 pb-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="block">
                    <span className="font-display block text-[24px] font-semibold tracking-[-0.02em] text-ink">{v.name}</span>
                    <span className="mt-1 block text-[14.5px] text-muted">{v.text}</span>
                  </span>
                  <span className="btn btn-primary shrink-0">
                    View landing page
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
