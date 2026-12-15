import type { ReactNode } from "react";
import { cx } from "@/components/ui";

/** Infinite horizontal ticker. Pauses on hover; stops for reduced motion. */
export function Marquee({
  children,
  className = "",
  seconds = 40,
}: {
  children: ReactNode;
  className?: string;
  seconds?: number;
}) {
  const track = "marquee-track flex shrink-0 items-center gap-x-10 pr-10 md:gap-x-[60px] md:pr-[60px]";
  return (
    <div
      className={cx("marquee flex overflow-hidden", className)}
      style={{ ["--dur" as string]: `${seconds}s` }}
    >
      <div className={track}>{children}</div>
      <div aria-hidden="true" className={track}>{children}</div>
    </div>
  );
}
