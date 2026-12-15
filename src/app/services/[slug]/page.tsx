import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_LIST, getService } from "@/lib/content";
import { UPWORK } from "@/lib/data";
import { Btn, Section, Tags, cx } from "@/components/ui";
import { FaqList, IconDot, InnerPage, Mark, PageHero, SectionHead } from "@/components/inner";
import { ServiceCard } from "@/components/service-card";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_LIST.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.description };
}

export default async function Page({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = SERVICE_LIST.filter((x) => x.slug !== s.slug && x.category === s.category)
    .concat(SERVICE_LIST.filter((x) => x.slug !== s.slug && x.category !== s.category))
    .slice(0, 3);
  const words = s.h1.split(" ");
  const metaCards: [string, string, string][] = [
    ["Timeline", s.timeline, "bg-ink text-paper"],
    ["Technology", s.technology, "bg-soft text-ink"],
    ["Category", s.category, "bg-white text-ink"],
    ["Updated", s.updated, "bg-white text-ink"],
    ["Reading time", s.reading, "bg-lime text-ink"],
  ];
  const overview = [
    ["Overview", s.overview, "bg-white text-ink"],
    ["Problem", s.problem, "bg-ink text-paper"],
    ["Solution", s.solution, "bg-lime text-ink"],
  ];
  return (
    <InnerPage active="Services">
      <PageHero
        chip={`Services / ${s.title}`}
        title={<>{words.slice(0, -2).join(" ")} <Mark>{words.slice(-2).join(" ")}</Mark></>}
        text={s.intro}
        buttons={<><Btn href={UPWORK} tone="ink">Start your project</Btn><Btn href={UPWORK} tone="outline-ink">Chat on Upwork</Btn></>}
        below={
          <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap">
            {metaCards.map(([a, b, c]) => (
              <div key={a} className={cx("rounded-[20px] p-4 md:flex-[1_1_130px] md:rounded-[22px] md:px-5 md:py-[18px]", c)}>
                <div className="text-[12.5px] opacity-70">{a}</div>
                <div className="mt-1 font-display text-[18px] font-bold leading-[1.2] md:text-[19px]">{b}</div>
              </div>
            ))}
          </div>
        }
        right={
          <section className="flex min-h-[420px] flex-[1_1_400px] flex-col justify-between gap-6 rounded-[28px] bg-lime p-6 md:min-h-[520px] md:rounded-[32px] md:p-10">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-ink px-[18px] py-2.5 text-[14px] font-semibold text-paper">Typical timeline</span>
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border-[1.5px] border-ink text-[20px]">↗</span>
            </div>
            <div>
              <div className="font-display text-[clamp(72px,9vw,140px)] font-bold leading-[0.9] tracking-[-0.05em]">{s.timeline.replace(" weeks", "")}</div>
              <div className="mt-1.5 font-display text-[24px] font-bold md:text-[26px]">weeks, first release live</div>
            </div>
            <Tags items={s.stack} className="bg-ink text-paper" />
          </section>
        }
      />
      <Section id="overview" className="bg-paper pt-6 text-ink md:pt-10">
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
          {overview.map(([t, d, c], i) => (
            <div key={t} className={cx("flex min-h-[320px] flex-col justify-between gap-8 rounded-[26px] p-6 md:min-h-[360px] md:rounded-[30px] md:p-10", c)}>
              <div className="font-display text-[15px] font-bold uppercase tracking-[0.1em] opacity-70">0{i + 1}</div>
              <div>
                <h2 className="m-0 mb-3.5 font-display text-[clamp(30px,3vw,42px)] tracking-[-0.03em]">{t}</h2>
                <p className="m-0 text-[16.5px] leading-[1.65] opacity-85 md:text-[17px]">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="features" className="bg-ink text-paper">
        <SectionHead dark eyebrow="Features" title="What you get" />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-3 md:gap-5">
          {s.features.map((f, i) => (
            <li key={f.title} className={cx("flex min-h-[280px] flex-col justify-between gap-7 rounded-[26px] p-6 md:min-h-[300px] md:rounded-[30px] md:p-8", i === 1 ? "bg-lime text-ink" : "bg-card text-paper")}>
              <IconDot dark={i === 1}>✓</IconDot>
              <div>
                <b className="font-display text-[26px] leading-[1.12] md:text-[27px]">{f.title}</b>
                <p className="m-0 mt-3 text-[16px] leading-[1.6] opacity-85">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="process" className="bg-white text-ink">
        <SectionHead eyebrow="Development process" title="Five steps, the same shape every time" />
        <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-5 md:gap-4">
          {s.steps.map((st, i) => (
            <li key={st.title} className={cx("flex min-h-[250px] flex-col justify-between gap-7 rounded-[26px] p-6 md:min-h-[280px] md:rounded-[28px]", ["bg-paper text-ink", "bg-ink text-paper", "bg-paper text-ink", "bg-ink text-paper", "bg-lime text-ink"][i])}>
              <div className={cx("font-display text-[52px] font-bold leading-none md:text-[56px]", i === 1 || i === 3 ? "text-lime" : "")}>0{i + 1}</div>
              <div>
                <b className="font-display text-[23px]">{st.title}</b>
                <p className="m-0 mt-2 text-[15px] leading-[1.55] opacity-85">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <section className="bg-lime px-5 py-10 text-ink md:px-[5%] md:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <div className="font-display text-[clamp(26px,3vw,38px)] font-bold tracking-[-0.03em]">Technology stack</div>
          <Tags items={s.stack} className="bg-ink !px-5 !py-3 font-display !text-[16px] text-paper md:!text-[17px]" />
        </div>
      </section>
      <Section id="benefits" className="bg-paper text-ink">
        <SectionHead eyebrow="Benefits" title="Why it holds up after launch" />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-3 md:gap-5">
          {s.benefits.map((b, i) => (
            <li key={b.title} className={cx("flex min-h-[230px] flex-col justify-between gap-6 rounded-[26px] p-6 md:rounded-[30px] md:p-8", i === 1 ? "bg-soft" : "bg-white")}>
              <div className="font-display text-[44px] font-bold leading-none text-green">0{i + 1}</div>
              <div>
                <b className="font-display text-[25px] md:text-[26px]">{b.title}</b>
                <p className="m-0 mt-2.5 text-[16px] leading-[1.6] text-body">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="deliverables" className="bg-ink text-paper" innerClassName="flex flex-wrap gap-3.5 md:gap-5">
        <div className="flex-[1_1_420px] rounded-[28px] bg-card p-6 md:rounded-[32px] md:p-12">
          <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-lime">Deliverables</div>
          <h2 className="m-0 mb-7 font-display text-[clamp(30px,3vw,42px)] tracking-[-0.03em]">What you leave with</h2>
          <ul className="m-0 list-none p-0">
            {s.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-4 border-t border-line py-4 text-[17px] md:text-[18px]">
                <IconDot>✓</IconDot>
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-[1.2_1_520px] flex-col gap-3.5 md:gap-4">
          <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-lime">Timeline</div>
          {s.plan.map((p, i) => (
            <div key={p.title} className={cx("flex flex-wrap items-center gap-x-7 gap-y-2.5 rounded-[24px] p-6 md:px-[30px] md:py-[26px]", i === 1 ? "bg-lime text-ink" : "bg-card text-paper")}>
              <span className={cx("min-w-[130px] font-display text-[20px] font-bold", i === 1 ? "" : "text-lime")}>{p.when}</span>
              <b className="min-w-[110px] font-display text-[26px]">{p.title}</b>
              <span className="flex-[1_1_220px] text-[16px] leading-[1.5] opacity-85">{p.text}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="faq" className="bg-white text-ink">
        <SectionHead eyebrow="Questions" title={`About ${s.title.toLowerCase()}`} />
        <FaqList items={s.faqs} />
      </Section>
      <Section id="related" className="bg-paper text-ink">
        <SectionHead eyebrow="Related services" title="Often paired with this" />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-3 md:gap-5">
          {related.map((r, i) => (
            <ServiceCard key={r.slug} s={r} i={i + 1} />
          ))}
        </ul>
      </Section>
    </InnerPage>
  );
}
