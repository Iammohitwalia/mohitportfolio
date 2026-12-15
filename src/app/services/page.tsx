import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FAQ_SERVICES, SERVICE_LIST } from "@/lib/content";
import { UPWORK } from "@/lib/data";
import { Btn, Section } from "@/components/ui";
import { FaqList, InnerPage, Mark, PageHero, SectionHead, StatCard, IconDot } from "@/components/inner";
import { ServicesBrowser } from "@/components/services-browser";
import { cx } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Product engineering, commerce platforms, AI and automation. Each engagement is scoped around a release you can use.",
};

const STEPS5 = SERVICE_LIST[0].steps;
const WHY = [
  ["Direct collaboration", "No account layer between you and the work. Questions get an answer from the person building it."],
  ["A release, not a pile of tasks", "We agree what the first version must do, then build that before the extras."],
  ["Stack you can keep", "Next.js, Node, WordPress, Shopify, or Webflow. The choice follows the product, and you are not locked into a private framework."],
  ["Remote, on purpose", "Calls are in India Standard Time, with overlap for US and UK hours when the work needs it."],
];

export default function Page() {
  const cats = Array.from(new Set(SERVICE_LIST.map((s) => s.category)));
  return (
    <InnerPage active="Services">
      <PageHero
        chip="Services"
        title={<>Services that help businesses <Mark>build, scale</Mark> and automate.</>}
        text="Product engineering, commerce platforms, and the automation around them. Each engagement is scoped around a release you can use, not a catalogue of hours."
        buttons={<><Btn href="#grid" tone="ink">View services</Btn><Btn href={UPWORK} tone="outline-ink">Book a consultation</Btn></>}
        below={
          <div className="flex flex-wrap gap-3.5 md:gap-5">
            <StatCard value="250+" label="Projects" tone="ink" />
            <StatCard value="5+" label="Years" tone="soft" />
            <StatCard value="100%" label="Job success" tone="white" />
            <StatCard value="Top Rated Plus" label="on Upwork" tone="lime" />
          </div>
        }
        right={
          <section className="relative min-h-[460px] flex-[1_1_400px] overflow-hidden rounded-[28px] bg-ink text-paper md:min-h-[560px] md:rounded-[32px]">
            <Image src="/img/services.webp" alt="Mohit Walia" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/0" />
            <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
              <div className="mb-2 font-display text-[26px] font-bold leading-[1.1] md:text-[32px]">Ten services, one shape of engagement.</div>
              {cats.map((c) => (
                <a key={c} href="#grid" className="flex items-center justify-between border-t border-white/20 py-3 font-display text-[18px] text-paper no-underline">
                  <span>{c}</span>
                  <span className="text-[14px] text-lime">{SERVICE_LIST.filter((s) => s.category === c).length} →</span>
                </a>
              ))}
            </div>
          </section>
        }
      />
      <Section id="grid" className="bg-paper pt-12 text-ink md:pt-20">
        <ServicesBrowser services={SERVICE_LIST} />
      </Section>
      <Section id="process" className="bg-ink text-paper">
        <SectionHead dark eyebrow="Process" title="From the first call to a release you can run." text="Five steps. The same shape on every service, with the details changed to fit the product." />
        <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-5 md:gap-4">
          {STEPS5.map((s, i) => (
            <li key={s.title} className={cx("flex min-h-[260px] flex-col justify-between gap-7 rounded-[26px] p-6 md:min-h-[300px] md:rounded-[28px]", i % 2 ? "bg-lime text-ink" : "bg-card text-paper")}>
              <div className={cx("font-display text-[52px] font-bold leading-none md:text-[58px]", i % 2 ? "" : "text-lime")}>0{i + 1}</div>
              <div>
                <b className="font-display text-[23px]">{s.title}</b>
                <p className="m-0 mt-2 text-[15px] leading-[1.55] opacity-85">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="why" className="bg-paper text-ink">
        <SectionHead eyebrow="Why work with me" title="A senior builder, not a rotating cast." text="You work with the person who writes the code and explains the tradeoffs. The process stays visible from the first call to launch." />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2 md:gap-5">
          {WHY.map(([t, d], i) => (
            <li key={t} className={cx("flex items-start gap-5 rounded-[26px] p-6 md:rounded-[30px] md:p-8", ["bg-white", "bg-lime", "bg-soft", "bg-white"][i])}>
              <IconDot dark>0{i + 1}</IconDot>
              <div>
                <b className="font-display text-[23px] leading-[1.15] md:text-[25px]">{t}</b>
                <p className="m-0 mt-2.5 text-[16px] leading-[1.6] text-body">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="faq" className="bg-white text-ink">
        <SectionHead eyebrow="Questions" title="Before we start." text="If your question is not here, send it on Upwork." />
        <FaqList items={FAQ_SERVICES} />
        <p className="mt-6 text-[15px] text-body">More answers on the <Link href="/faq" className="font-semibold text-ink underline underline-offset-4">FAQ page</Link>.</p>
      </Section>
    </InnerPage>
  );
}
