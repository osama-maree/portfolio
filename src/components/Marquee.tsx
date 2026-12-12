import { stack } from "@/content/profile";

// The stack scrolls past under the hero. The list is rendered twice so the loop has no seam.
export function Marquee() {
  return (
    <section aria-label="Tools I work with" className="border-y border-line bg-surface/60 py-5">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track flex w-max">
          {[...stack, ...stack].map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= stack.length}
              className="flex items-center gap-10 pr-10 text-lg font-semibold tracking-tight text-muted"
            >
              {item}
              <span className="size-1.5 rounded-full bg-accent/70" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
