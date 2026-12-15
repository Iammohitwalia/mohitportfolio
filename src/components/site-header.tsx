"use client";

import { useEffect, useState } from "react";
import { NAV, UPWORK } from "@/lib/data";
import { Btn, Logo, cx } from "@/components/ui";

type Variant = "bento" | "spotlight" | "bigtype";

const THEME: Record<
  Variant,
  {
    wrap: string;
    nav: string;
    cta: "ink" | "lime" | "paper";
    menuBtn: string;
    menuIcon: string;
    panel: string;
    link: string;
  }
> = {
  bento: {
    wrap: "text-ink",
    nav: "rounded-full border border-[#dee1d6] bg-white px-7",
    cta: "ink",
    menuBtn: "bg-ink",
    menuIcon: "#F5F6EF",
    panel: "bg-white text-ink border border-[#dee1d6]",
    link: "border-[#dee1d6]",
  },
  spotlight: {
    wrap: "text-paper border-b border-line",
    nav: "",
    cta: "lime",
    menuBtn: "border border-[#3a3f3a] bg-transparent",
    menuIcon: "#F5F6EF",
    panel: "bg-card text-paper border border-line",
    link: "border-line",
  },
  bigtype: {
    wrap: "text-paper",
    nav: "",
    cta: "paper",
    menuBtn: "bg-lime",
    menuIcon: "#111311",
    panel: "bg-card text-paper border border-line",
    link: "border-line",
  },
};

export function SiteHeader({ variant }: { variant: Variant }) {
  const [open, setOpen] = useState(false);
  const t = THEME[variant];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={cx("px-5 md:px-[5%]", t.wrap)}>
      <header className="flex items-center justify-between gap-4 py-3 md:py-[22px]">
        <Logo />
        <nav aria-label="Main" className={cx("hidden gap-x-7 text-[15px] font-medium md:flex", t.nav)}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="py-3 no-underline hover:opacity-75">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Btn href={UPWORK} tone={t.cta} block={false}>
            Let&rsquo;s talk
          </Btn>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className={cx(
            "flex size-12 cursor-pointer items-center justify-center rounded-full p-0 md:hidden",
            t.menuBtn,
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-[22px]"
            fill="none"
            stroke={t.menuIcon}
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </header>
      {open && (
        <div
          id="mobile-menu"
          className={cx("mb-4 rounded-3xl p-5 md:hidden", t.panel)}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={cx(
                  "flex min-h-[52px] items-center border-b font-display text-[20px] font-semibold no-underline",
                  t.link,
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <Btn href={UPWORK} tone={variant === "bento" ? "ink" : "lime"}>
              Let&rsquo;s talk
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
}
