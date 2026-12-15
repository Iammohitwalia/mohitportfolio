import type { ReactNode } from "react";

import Link from "next/link";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Mohit Walia home"
      className={cx("flex items-center gap-3 no-underline", className)}
    >
      <svg aria-hidden="true" viewBox="0 0 100 100" className="size-[38px] md:size-[42px]">
        <rect x="4" y="4" width="92" height="92" rx="26" fill="#C6F432" />
        <text
          x="42"
          y="69"
          textAnchor="middle"
          fontFamily="Space Grotesk Variable, sans-serif"
          fontWeight="700"
          fontSize="58"
          fill="#111311"
        >
          m
        </text>
        <rect x="69" y="30" width="10" height="40" fill="#111311" />
      </svg>
      <span className="font-display text-[20px] font-bold md:text-[23px]">
        mohit walia
      </span>
    </Link>
  );
}

type BtnTone = "lime" | "ink" | "paper" | "outline-ink" | "outline-paper";

const BTN: Record<BtnTone, string> = {
  lime: "bg-lime text-ink border-lime",
  ink: "bg-ink text-paper border-ink",
  paper: "bg-paper text-ink border-paper",
  "outline-ink": "bg-transparent text-ink border-ink",
  "outline-paper": "bg-transparent text-paper border-[#565c54]",
};

export function Btn({
  href,
  tone,
  children,
  className = "",
  block = true,
}: {
  href: string;
  tone: BtnTone;
  children: ReactNode;
  className?: string;
  block?: boolean;
}) {
  const external = href.startsWith("http");
  const Tag = external || href.startsWith("#") ? "a" : Link;
  return (
    <Tag
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cx(
        "inline-flex min-h-[54px] items-center justify-center rounded-full border-[1.5px] px-[26px] text-[15px] font-semibold no-underline transition-opacity hover:opacity-80 md:min-h-[52px]",
        block && "w-full sm:w-auto",
        BTN[tone],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "mb-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] md:text-[13px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function H2({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cx(
        "m-0 font-display text-[clamp(34px,4.6vw,60px)] leading-[1.05] tracking-[-0.03em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Tags({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {items.map((t) => (
        <li
          key={t}
          className={cx(
            "inline-block rounded-full px-3.5 py-[7px] text-[13px] font-medium",
            className,
          )}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Section({
  id,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cx(
        "px-5 py-[clamp(56px,8vw,120px)] md:px-[5%]",
        className,
      )}
    >
      <div data-reveal-group className={cx("mx-auto w-full max-w-[1200px]", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
