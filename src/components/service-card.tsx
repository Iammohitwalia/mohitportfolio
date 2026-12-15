import Link from "next/link";
import type { Service } from "@/lib/content";
import { PALETTE } from "@/components/inner";
import { Tags, cx } from "@/components/ui";

export function ServiceCard({ s, i, wide = false }: { s: Service; i: number; wide?: boolean }) {
  const [bg, fg, ac] = PALETTE[i % 6];
  const tags = [s.technology, ...s.stack.filter((t) => t !== s.technology)].slice(0, 3);
  return (
    <li className={cx("flex", wide ? "md:col-span-2 lg:col-span-3" : "")}>
      <Link
        href={`/services/${s.slug}`}
        className={cx(
          "flex min-h-[300px] w-full flex-col justify-between gap-7 rounded-[26px] p-6 no-underline transition-transform hover:-translate-y-0.5 md:min-h-[340px] md:rounded-[30px] md:p-[30px]",
          bg,
          fg,
        )}
      >
        <div className="flex items-center justify-between">
          <span className={cx("text-[12.5px] font-bold uppercase tracking-[0.1em]", ac)}>{s.category}</span>
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-current text-[18px]">↗</span>
        </div>
        <div>
          <b className="mb-3 block font-display text-[28px] leading-[1.1] tracking-[-0.025em] md:text-[30px]">{s.title}</b>
          <p className="mb-[18px] mt-0 text-[15.5px] leading-[1.6] opacity-80">{s.description}</p>
          <Tags items={tags} className="bg-[rgba(127,127,127,.2)]" />
          <div className="mt-5 font-display font-bold">Read more →</div>
        </div>
      </Link>
    </li>
  );
}
