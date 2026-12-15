"use client";

import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/lib/content";
import { PALETTE } from "@/components/inner";
import { cx } from "@/components/ui";

export function PostCard({ b, i }: { b: Post; i: number }) {
  const [bg, fg, ac] = PALETTE[i % 6];
  const exc = b.excerpt.length > 150 ? `${b.excerpt.slice(0, 150).replace(/\s+\S*$/, "")}…` : b.excerpt;
  return (
    <li className="flex">
      <Link
        href={`/blog/${b.slug}`}
        className={cx("flex min-h-[340px] w-full flex-col justify-between gap-7 rounded-[26px] p-6 no-underline transition-transform hover:-translate-y-0.5 md:min-h-[360px] md:rounded-[30px] md:p-[30px]", bg, fg)}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[rgba(127,127,127,.2)] px-4 py-2 text-[13px] font-bold">{b.category}</span>
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-current">↗</span>
        </div>
        <div>
          <b className="mb-3 block font-display text-[25px] leading-[1.15] tracking-[-0.025em] md:text-[27px]">{b.title}</b>
          <p className="mb-[18px] mt-0 text-[15px] leading-[1.6] opacity-80">{exc}</p>
          <div className={cx("text-[13.5px] font-semibold", ac)}>{b.date} · {b.read}</div>
        </div>
      </Link>
    </li>
  );
}

export function PostsBrowser({ posts }: { posts: Post[] }) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter posts" className="mb-8 flex flex-wrap gap-2.5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cx("min-h-11 cursor-pointer rounded-full border px-4 text-[13.5px] font-semibold", cat === c ? "border-ink bg-ink text-paper" : "border-[#dee1d6] bg-white text-ink")}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {list.map((b) => (
          <PostCard key={b.slug} b={b} i={posts.indexOf(b)} />
        ))}
      </ul>
    </div>
  );
}
