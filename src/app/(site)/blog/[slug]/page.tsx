import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CtaPanel, IconTile } from "@/components/site/blocks";
import { TONES, Tick } from "@/components/site/visuals";
import { POSTS, postDate, type PostBlock } from "@/lib/site";

/** Only the published guides exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return post
    ? { title: `${post.title} | ShopCube`, description: post.summary }
    : {};
}

function Block({ block }: { block: PostBlock }) {
  if (block.kind === "p") {
    return (
      <p className="max-w-[65ch] text-pretty text-[17px] leading-[1.7] text-ink/80">
        {block.text}
      </p>
    );
  }
  if (block.kind === "partner") {
    return (
      <aside className="relative isolate overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-9">
        <div
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-[300px] w-[300px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in srgb, var(--orange) 45%, transparent), transparent)",
          }}
          aria-hidden
        />
        <p className="text-[13.5px] font-medium text-white/60">
          For food safety &amp; hospitality consultants
        </p>
        <h3 className="font-display heading-tight mt-2 max-w-[520px] text-balance text-[24px] font-semibold sm:text-[28px]">
          Advise UK restaurants? Join the ShopCube Partner Network
        </h3>
        <p className="mt-3 max-w-[520px] text-pretty text-[15px] leading-relaxed text-white/65">
          Connect with hospitality and retail operators who need compliance
          guidance alongside modern POS and digital food safety tools.
        </p>
        <Link href="/partners/consultants" className="btn btn-white btn-sm mt-6">
          Register as a Consultant
        </Link>
      </aside>
    );
  }
  // a list reads faster as cards: a number or a tick, the point, then its detail
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {block.items.map((item, i) => (
        <li
          key={item.title}
          className="rounded-[24px] border border-ink/8 bg-white p-6"
        >
          {block.icon === "check" ? (
            <Tick size={28} />
          ) : (
            <span className="font-display text-[15px] font-semibold tabular-nums text-ink/40">
              0{i + 1}
            </span>
          )}
          <h3 className="font-display mt-4 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink">
            {item.title}
          </h3>
          <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        back={{ href: "/blog", label: "Back to guides" }}
        title={post.title}
        lede={
          <>
            {post.summary}
            <span className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
              <span className="rounded-full bg-surface px-3 py-1 font-medium text-ink">
                {post.kind}
              </span>
              <time dateTime={post.date}>{postDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.minutes} min read</span>
            </span>
          </>
        }
      />

      {/* the guide at a glance: its five parts as a route you can jump along */}
      <section className="bg-canvas pb-16 lg:pb-20">
        <div className="container-x">
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            {post.sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex h-full flex-col rounded-[24px] border border-ink/8 bg-white p-5 transition-colors hover:border-ink/25"
                >
                  <span className="flex items-center justify-between">
                    <IconTile name={s.icon} tone={TONES[i % 3]} />
                    <span className="font-display text-[14px] font-semibold tabular-nums text-ink/35">
                      0{i + 1}
                    </span>
                  </span>
                  <span className="font-display mt-5 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {s.title}
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <article className="bg-white py-16 lg:py-24">
        <div className="container-x space-y-16 lg:space-y-24">
          {post.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 gap-6 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,1fr)] lg:gap-16"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <span className="font-display text-[15px] font-semibold tabular-nums text-ink/40">
                  0{i + 1}
                </span>
                <h2 className="font-display heading-tight mt-2 text-balance text-[28px] font-semibold text-ink sm:text-[32px]">
                  {s.title}
                </h2>
              </div>
              <div className="space-y-6">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <div className="bg-canvas pt-20 lg:pt-28">
        <CtaPanel
          title={post.next.title}
          text={post.next.text}
          primary={{
            href: "/partners/consultants",
            label: "Register as a Consultant",
          }}
          secondary={{
            href: "/services",
            label: "Explore ShopCube POS & Platform",
          }}
        />
      </div>
    </>
  );
}
