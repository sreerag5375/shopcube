import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ArrowRight, CtaPanel } from "@/components/site/blocks";
import { PostCover } from "@/components/site/PostCover";
import { BLOG_INTRO, POSTS, postDate, postHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog & Guides | ShopCube",
  description: BLOG_INTRO.text,
};

export default function BlogPage() {
  return (
    <>
      <PageHero title={BLOG_INTRO.title} muted={BLOG_INTRO.muted} lede={BLOG_INTRO.text} />

      <section className="bg-canvas pb-20 lg:pb-28">
        <div className="container-x">
          <Reveal group as="ul" className="grid gap-6">
            {POSTS.map((post) => (
              <li key={post.slug}>
                <article className="group relative grid overflow-hidden rounded-[34px] border border-ink/8 bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-50px_rgba(20,14,40,.5)] lg:grid-cols-2">
                  <PostCover post={post} className="min-h-[320px] !rounded-none lg:min-h-[440px]" />
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] text-muted">
                      <span className="rounded-full bg-surface px-3 py-1 font-medium text-ink">{post.kind}</span>
                      <time dateTime={post.date}>{postDate(post.date)}</time>
                      <span aria-hidden>·</span>
                      <span>{post.minutes} min read</span>
                    </p>
                    <h2 className="font-display heading-tight mt-5 text-balance text-[28px] font-semibold text-ink sm:text-[36px]">
                      <Link href={postHref(post.slug)} className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-orange">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-[480px] text-pretty text-[16px] leading-relaxed text-muted">{post.summary}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-ink transition-colors group-hover:text-orange">
                      Read the full guide <ArrowRight size={15} />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaPanel
        title="Rather see it than read about it?"
        text="Short walkthroughs cover the day-to-day: editing your menu, taking orders, setting up modifiers and more."
        primary={{ href: "/how-to", label: "How-to videos" }}
        secondary={{ href: "/contact", label: "Ask our team" }}
      />
    </>
  );
}
