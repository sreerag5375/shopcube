import { Icon } from "@/components/site/blocks";
import { Stage, Tick } from "@/components/site/visuals";
import type { Post } from "@/lib/site";

/**
 * A guide's cover, drawn from the guide itself: its first list becomes a
 * clipboard of ticked lines, so the picture says what the guide covers.
 */
export function PostCover({ post, className = "" }: { post: Post; className?: string }) {
  const list = post.sections.flatMap((s) => s.blocks).find((b) => b.kind === "list");
  const lines = list?.kind === "list" ? list.items.map((i) => i.title) : [];
  return (
    <Stage className={className}>
      <div className="relative w-full max-w-[340px] rounded-[22px] bg-white p-6 pt-9 shadow-[0_40px_70px_-36px_rgba(26,18,51,.55)] ring-1 ring-ink/6">
        <span className="absolute left-1/2 top-0 grid h-9 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[10px] bg-ink text-white" aria-hidden>
          <Icon name="shield" size={18} />
        </span>
        <ul className="space-y-3">
          {lines.map((l) => (
            <li key={l} className="flex items-center gap-3 text-[13.5px] font-medium leading-snug text-ink">
              <Tick size={20} />
              {l}
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}
