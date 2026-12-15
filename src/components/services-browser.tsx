"use client";

import { useMemo, useState } from "react";
import type { Service } from "@/lib/content";
import { ServiceCard } from "@/components/service-card";
import { cx } from "@/components/ui";

export function ServicesBrowser({ services }: { services: Service[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(services.map((s) => s.category)))], [services]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = services.filter(
    (s) =>
      (cat === "All" || s.category === cat) &&
      `${s.title} ${s.description} ${s.stack.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter services" className="flex flex-wrap gap-2.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cx(
                "min-h-11 cursor-pointer rounded-full border px-4 text-[13.5px] font-semibold",
                cat === c ? "border-ink bg-ink text-paper" : "border-[#dee1d6] bg-white text-ink",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex min-h-12 w-full items-center gap-2.5 rounded-full border border-[#dee1d6] bg-paper px-5 text-body sm:w-[300px]">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">Search services</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services"
            className="w-full border-0 bg-transparent py-3 text-[15px] text-ink outline-none placeholder:text-body"
          />
        </label>
      </div>
      {list.length ? (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {list.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={services.indexOf(s)} wide={list.length % 3 === 1 && i === list.length - 1 && list.length > 1} />
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl bg-white p-8 text-body">No services match that search. Try another word.</p>
      )}
    </div>
  );
}
