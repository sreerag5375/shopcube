/**
 * Marks a block for the page's motion system.
 *
 * `reveal` arrives as one piece; `group` instead cascades the element's
 * direct children. MotionRoot watches for both, so this stays a plain
 * wrapper with no observer of its own.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  group = false,
  stagger,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  group?: boolean;
  stagger?: "fast" | "slow";
  as?: "div" | "section" | "li" | "article" | "figure" | "ul";
}) {
  const base = group ? `reveal-group${stagger ? ` stagger-${stagger}` : ""}` : "reveal";
  return (
    <Tag className={`${base} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
