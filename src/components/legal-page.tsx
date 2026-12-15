import { UPWORK } from "@/lib/data";
import { Btn, Section } from "@/components/ui";
import { Chip, InnerPage } from "@/components/inner";

export function LegalPage({
  title,
  lead,
  sections,
}: {
  title: string;
  lead: string;
  sections: { h: string; p: string[] }[];
}) {
  return (
    <InnerPage>
      <div className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-1 md:px-[5%] md:pb-10">
          <div className="flex flex-wrap items-end justify-between gap-6 rounded-[28px] bg-lime p-6 md:rounded-[32px] md:p-[clamp(28px,4vw,64px)]">
            <div>
              <Chip tone="ink">Legal</Chip>
              <h1 className="m-0 mt-5 font-display text-[clamp(40px,6.4vw,96px)] leading-none tracking-[-0.04em]">{title}</h1>
            </div>
            <div className="max-w-[420px]">
              <p className="mb-3.5 mt-0 text-[16.5px] leading-[1.55] md:text-[17px]">{lead}</p>
              <div className="font-display font-bold">Last updated 24 September 2026</div>
            </div>
          </div>
        </div>
      </div>
      <Section id="body" className="bg-paper pt-0 text-ink md:pt-0" innerClassName="flex flex-wrap items-start gap-6">
        <aside className="w-full flex-[1_1_280px] self-stretch">
          <nav aria-label="Contents" className="rounded-[26px] bg-ink p-6 text-paper md:rounded-[28px] md:p-7 lg:sticky lg:top-28">
            <div className="mb-3 font-display text-[20px] font-bold">Contents</div>
            {sections.map((s, i) => (
              <a key={s.h} href={`#l${i}`} className="flex gap-3 border-t border-line py-3 text-[15.5px] text-paper no-underline">
                <span className="font-bold text-lime">0{i + 1}</span>
                {s.h}
              </a>
            ))}
            <div className="mt-5"><Btn href={UPWORK} tone="lime">Ask on Upwork</Btn></div>
          </nav>
        </aside>
        <div className="flex w-full flex-[2.4_1_640px] flex-col gap-4 md:gap-[18px]">
          {sections.map((s, i) => (
            <section key={s.h} id={`l${i}`} className="scroll-mt-28 rounded-[26px] bg-white p-6 md:rounded-[30px] md:p-11">
              <div className="mb-3.5 flex items-baseline gap-[18px]">
                <span className="font-display text-[17px] font-bold text-green">0{i + 1}</span>
                <h2 className="m-0 font-display text-[clamp(26px,2.6vw,34px)] tracking-[-0.025em]">{s.h}</h2>
              </div>
              {s.p.map((t) => (
                <p key={t} className="m-0 mb-3.5 text-[16.5px] leading-[1.7] text-body md:text-[17px]">{t}</p>
              ))}
            </section>
          ))}
        </div>
      </Section>
    </InnerPage>
  );
}
