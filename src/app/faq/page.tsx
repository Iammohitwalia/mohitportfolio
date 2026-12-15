import type { Metadata } from "next";
import { FAQ_GROUPS } from "@/lib/content";
import { CHAT } from "@/lib/data";
import { Btn, Eyebrow, H2, Section } from "@/components/ui";
import { FaqList, InnerPage, Mark, PageHero, StatCard } from "@/components/inner";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about how a project starts, how we work together, and the technology behind it.",
};

export default function Page() {
  const groups = Object.entries(FAQ_GROUPS);
  const total = groups.reduce((n, [, i]) => n + i.length, 0);
  return (
    <InnerPage active="FAQ">
      <PageHero
        chip="FAQ"
        title={<>Questions, <Mark>answered.</Mark></>}
        text="A few answers about how a project starts, how we work together, and the technology behind it, before we talk."
        buttons={<><Btn href="#q0" tone="ink">Browse questions</Btn><Btn href={CHAT} tone="outline-ink">Ask on WhatsApp</Btn></>}
        below={
          <div className="flex flex-wrap gap-3.5 md:gap-5">
            <StatCard value={String(total)} label="Answers" tone="ink" />
            <StatCard value={String(groups.length)} label="Topics" tone="soft" />
            <StatCard value="24h" label="Typical reply" tone="white" />
          </div>
        }
        right={
          <section className="flex min-h-[380px] flex-[1_1_400px] flex-col justify-between gap-6 rounded-[28px] bg-lime p-6 md:min-h-[480px] md:rounded-[32px] md:p-10">
            <div aria-hidden="true" className="font-display text-[clamp(90px,10vw,160px)] font-bold leading-[0.8] tracking-[-0.05em]">?</div>
            <div>
              <div className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] md:text-[34px]">Don&rsquo;t see your question?</div>
              <p className="mb-5 mt-3 text-[16.5px] leading-[1.55]">Send it on WhatsApp. I usually reply within 24 hours.</p>
              <Btn href={CHAT} tone="ink">Ask on WhatsApp</Btn>
            </div>
          </section>
        }
      />
      {groups.map(([g, items], gi) => {
        const dark = gi === 1;
        return (
          <Section key={g} id={`q${gi}`} className={dark ? "bg-ink text-paper" : "bg-white text-ink"} innerClassName="flex flex-wrap gap-8 md:gap-10">
            <div className="flex-[1_1_280px]">
              <div className="lg:sticky lg:top-28">
                <Eyebrow className={dark ? "text-lime" : "text-green"}>0{gi + 1}</Eyebrow>
                <H2 className="text-[34px] md:text-[clamp(34px,3.6vw,52px)]">{g}</H2>
                <p className={`mb-0 mt-4 text-[16px] ${dark ? "text-[#b9bfb6]" : "text-body"}`}>{items.length} questions</p>
              </div>
            </div>
            <div className="flex-[2_1_600px]">
              <FaqList items={items} dark={dark} />
            </div>
          </Section>
        );
      })}
    </InnerPage>
  );
}
