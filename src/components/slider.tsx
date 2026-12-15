"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/components/ui";

/** Scroll-snap carousel with arrows, dots and (optional) autoplay that pauses on hover/focus. */
export function Slider({
  children,
  label,
  tone = "dark",
  autoplay = 6000,
  itemClass = "basis-[88%] md:basis-[calc(50%-10px)] lg:basis-[calc(33.333%-14px)]",
}: {
  children: ReactNode;
  label: string;
  tone?: "dark" | "light";
  autoplay?: number;
  itemClass?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);

  const step = useCallback(() => {
    const el = ref.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    return first && second ? second.offsetLeft - first.offsetLeft : (first?.offsetWidth ?? 0);
  }, []);

  const go = useCallback(
    (i: number) => {
      const el = ref.current;
      if (!el) return;
      const max = Math.max(0, Math.round((el.scrollWidth - el.clientWidth) / (step() || 1)));
      const n = i > max ? 0 : i < 0 ? max : i;
      el.scrollTo({ left: n * step(), behavior: "smooth" });
    },
    [step],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / (step() || 1)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [step]);

  useEffect(() => {
    if (!autoplay || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(active + 1), autoplay);
    return () => clearInterval(id);
  }, [autoplay, paused, active, go]);

  const btn = cx(
    "flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] text-[18px] transition-colors",
    tone === "dark" ? "border-line text-paper hover:bg-lime hover:text-ink" : "border-[#c9cdbf] text-ink hover:bg-ink hover:text-paper",
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ul
        ref={ref}
        className="m-0 flex list-none snap-x snap-mandatory items-stretch gap-4 overflow-x-auto p-0 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((c, i) => (
          <li key={i} className={cx("flex shrink-0 snap-start", itemClass)}>
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-hidden="true">
          {items.map((_, i) => (
            <span
              key={i}
              className={cx(
                "h-2 rounded-full transition-all",
                i === active ? "w-7" : "w-2 opacity-40",
                tone === "dark" ? "bg-lime" : "bg-ink",
              )}
            />
          ))}
        </div>
        <div className="flex gap-2.5">
          <button type="button" aria-label="Previous" onClick={() => go(active - 1)} className={btn}>←</button>
          <button type="button" aria-label="Next" onClick={() => go(active + 1)} className={btn}>→</button>
        </div>
      </div>
    </div>
  );
}
