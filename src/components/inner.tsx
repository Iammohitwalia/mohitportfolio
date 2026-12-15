import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { UPWORK } from "@/lib/data";
import { Btn, Eyebrow, cx } from "@/components/ui";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/** Palette used to rotate card colours: [background, text, accent] */
export const PALETTE = [
  ["bg-white", "text-ink", "text-green"],
  ["bg-ink", "text-paper", "text-lime"],
  ["bg-lime", "text-ink", "text-ink"],
  ["bg-white", "text-ink", "text-green"],
  ["bg-soft", "text-ink", "text-ink"],
  ["bg-card2", "text-paper", "text-lime"],
] as const;

export function InnerPage({ active, children }: { active?: string; children: ReactNode }) {
  return (
    <>
      <div id="top" className="bg-paper text-ink">
        <SiteHeader variant="bento" active={active} />
      </div>
      {children}
      <BigCta />
      <SiteFooter current="bento" tone="deep" />
    </>
  );
}

export function Mark({ children }: { children: ReactNode }) {
  return <span className="rounded-[10px] bg-lime px-2 md:rounded-[14px] md:px-3">{children}</span>;
}

export function Chip({
  children,
  tone = "white",
}: {
  children: ReactNode;
  tone?: "white" | "ink" | "lime";
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-4 py-[9px] text-[13.5px] font-semibold",
        tone === "white" && "border-[#dee1d6] bg-white text-ink",
        tone === "ink" && "border-ink bg-ink text-paper",
        tone === "lime" && "border-lime bg-lime text-ink",
      )}
    >
      {children}
    </span>
  );
}

export function StatCard({
  value,
  label,
  tone,
}: {
  value: string;
  label: string;
  tone: "ink" | "soft" | "white" | "lime";
}) {
  const t = {
    ink: "bg-ink text-paper [&_b]:text-lime",
    soft: "bg-soft text-ink",
    white: "bg-white text-ink",
    lime: "bg-lime text-ink",
  }[tone];
  return (
    <div className={cx("flex-[1_1_150px] rounded-[24px] p-5 md:p-6", t)}>
      <b className="block font-display text-[clamp(28px,3.4vw,44px)] font-bold leading-none tracking-[-0.03em]">{value}</b>
      <div className="mt-1.5 text-[14px] opacity-80">{label}</div>
    </div>
  );
}

export function PageHero({
  chip,
  title,
  text,
  buttons,
  right,
  below,
}: {
  chip: string;
  title: ReactNode;
  text: string;
  buttons: ReactNode;
  right: ReactNode;
  below?: ReactNode;
}) {
  return (
    <div className="bg-paper text-ink">
      <main className="mx-auto flex max-w-[1440px] flex-wrap gap-3.5 px-5 pb-8 pt-1 md:gap-5 md:px-[5%] md:pb-10">
        <section className="flex min-w-0 flex-[999_1_620px] flex-col gap-3.5 md:gap-5">
          <div className="flex flex-1 flex-col justify-between gap-7 rounded-[28px] bg-white p-6 md:rounded-[32px] md:p-[clamp(26px,4vw,56px)]">
            <div>
              <Chip>{chip}</Chip>
            </div>
            <h1 className="m-0 font-display text-[clamp(38px,5.6vw,80px)] leading-[1.03] tracking-[-0.035em]">{title}</h1>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <p className="m-0 max-w-[520px] text-[16.5px] leading-[1.6] text-body md:text-[18px]">{text}</p>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">{buttons}</div>
            </div>
          </div>
          {below}
        </section>
        {right}
      </main>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12", className)}>
      <div className="flex-[1_1_420px]">
        <Eyebrow className={dark ? "text-lime" : "text-green"}>{eyebrow}</Eyebrow>
        <h2 className="m-0 font-display text-[34px] leading-[1.05] tracking-[-0.03em] md:text-[clamp(34px,4.6vw,60px)]">{title}</h2>
      </div>
      {text && <p className={cx("m-0 max-w-[420px] text-[16px] leading-[1.6]", dark ? "text-[#b9bfb6]" : "text-body")}>{text}</p>}
    </div>
  );
}

export function IconDot({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "flex size-11 flex-none items-center justify-center rounded-full font-bold",
        dark ? "bg-ink text-lime" : "bg-lime text-ink",
      )}
    >
      {children}
    </span>
  );
}

export function FaqList({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          open={i === 0}
          className={cx(
            "group rounded-[22px] border px-5 md:rounded-3xl md:px-7",
            dark ? "border-line bg-card text-paper" : "border-[#dee1d6] bg-white text-ink",
          )}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-display text-[18px] font-semibold leading-[1.3] md:py-6 md:text-[22px] [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span
              aria-hidden="true"
              className="flex size-9 flex-none items-center justify-center rounded-full bg-lime text-[22px] font-medium text-ink transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className={cx("m-0 mb-6 max-w-[760px] text-[16px] leading-[1.65] md:text-[16.5px]", dark ? "text-[#b9bfb6]" : "text-body")}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx("no-underline", className)}>
      {children}
    </Link>
  );
}

export function BigCta() {
  return (
    <section id="contact" className="overflow-hidden bg-ink px-5 py-16 text-center text-paper md:px-[5%] md:py-[clamp(72px,9vw,140px)]">
      <div className="mb-3 text-[14px] font-semibold text-lime">● Available for new projects</div>
      <a
        href={UPWORK}
        target="_blank"
        rel="noopener noreferrer"
        className="block font-display text-[clamp(52px,15vw,220px)] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-lime no-underline transition-opacity hover:opacity-80"
      >
        Let&rsquo;s talk
      </a>
      <p className="mx-auto mb-7 mt-6 max-w-[480px] text-[16px] leading-[1.6] text-[#b9bfb6] md:text-[18px]">
        Tell me what you want to build. I reply on Upwork, usually the same day.
      </p>
      <div className="mx-auto max-w-[360px]">
        <Btn href={UPWORK} tone="lime">Start a project →</Btn>
      </div>
    </section>
  );
}

export function PhotoCard({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  position = "object-center",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={cx("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cx("object-cover", position)} />
    </div>
  );
}
