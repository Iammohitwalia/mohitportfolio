import type { Metadata } from "next";
import Image from "next/image";
import { FAQ_CONTACT } from "@/lib/content";
import { CONTACT, UPWORK } from "@/lib/data";
import { Btn, Eyebrow, H2, Section, cx } from "@/components/ui";
import { FaqList, InnerPage, Mark, PageHero, SectionHead } from "@/components/inner";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a freelance project, SaaS build, AI solution, automation, or technical consulting engagement with Mohit Walia.",
};

const INFO: [string, string, string, string?][] = [
  ["Phone / WhatsApp", CONTACT.phone, "bg-ink text-paper", CONTACT.phoneHref],
  ["Email", CONTACT.email, "bg-lime text-ink", CONTACT.emailHref],
  ["Location", "Himachal Pradesh, India", "bg-white text-ink"],
  ["Time zone", "IST (UTC +5:30)", "bg-soft text-ink"],
  ["Response time", "Usually within 24 hours", "bg-white text-ink"],
  ["Availability", "Available for new projects", "bg-soft text-ink"],
];
const WHAT = [
  ["Freelance projects", "A scoped release for a site, product, or feature, with a clear first version."],
  ["SaaS development", "The product workflow, accounts, and billing for a version you can put in front of users."],
  ["AI automation", "Practical AI features and workflows, with a person still involved where judgment matters."],
  ["Technical consulting", "A direct recommendation on the stack, the architecture, and what to build next."],
];
const STEPS = [
  ["Fill in the form", "Tell me about the project, the budget, and the timeline."],
  ["WhatsApp opens", "The form opens WhatsApp with your note filled in."],
  ["You send it", "You still send the message. Nothing is sent until you do."],
];

export default function Page() {
  return (
    <InnerPage active="Contact">
      <PageHero
        chip="Let's connect"
        title={<>Let&rsquo;s build something <Mark>amazing</Mark> together.</>}
        text="I'm available for freelance projects, long-term partnerships, SaaS development, AI solutions, automation, and technical consulting."
        buttons={<><Btn href={UPWORK} tone="ink">Chat with me on Upwork</Btn><Btn href="#form" tone="outline-ink">Fill the form</Btn></>}
        below={
          <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
            {INFO.map(([a, b, c, href]) => (
              <div key={a} className={cx("min-w-0 rounded-[22px] px-5 py-5 md:rounded-3xl md:px-6", c)}>
                <dt className="text-[13px] opacity-70">{a}</dt>
                <dd className="m-0 mt-1.5 break-words font-display text-[19px] font-bold leading-[1.2] md:text-[20px]">
                  {href ? <a href={href} className="text-inherit no-underline hover:underline">{b}</a> : b}
                </dd>
              </div>
            ))}
          </dl>
        }
        right={
          <section className="relative min-h-[460px] flex-[1_1_400px] overflow-hidden rounded-[28px] bg-lime md:min-h-[560px] md:rounded-[32px]">
            <Image src="/img/contact.webp" alt="Mohit Walia smiling" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
            <div className="absolute left-4 top-4 rounded-full bg-ink px-[18px] py-3 text-[14px] font-semibold text-paper md:left-[22px] md:top-[22px]">● Available for new projects</div>
          </section>
        }
      />
      <Section id="what" className="bg-white text-ink">
        <SectionHead eyebrow="What I take on" title="How we can work together" />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {WHAT.map(([t, d], i) => (
            <li key={t} className={cx("flex min-h-[260px] flex-col justify-between gap-7 rounded-[26px] p-6 md:min-h-[280px] md:rounded-[28px] md:p-7", ["bg-paper", "bg-ink text-paper", "bg-lime", "bg-soft"][i])}>
              <div className={cx("font-display text-[46px] font-bold leading-none", i === 1 ? "text-lime" : "")}>0{i + 1}</div>
              <div>
                <b className="font-display text-[24px] leading-[1.12]">{t}</b>
                <p className="m-0 mt-2.5 text-[15.5px] leading-[1.6] opacity-85">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="form" className="bg-ink text-paper" innerClassName="flex flex-wrap items-start gap-8 md:gap-8">
        <div className="flex-[1_1_380px]">
          <Eyebrow className="text-lime">Start here</Eyebrow>
          <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Tell me about the project</H2>
          <p className="mb-9 mt-[18px] text-[16.5px] leading-[1.6] text-[#b9bfb6] md:text-[17px]">The form opens WhatsApp with your note filled in. You still send the message.</p>
          <ol className="m-0 list-none p-0">
            {STEPS.map(([a, b], i) => (
              <li key={a} className="flex items-start gap-4 border-t border-line py-5">
                <span className="flex size-10 flex-none items-center justify-center rounded-full bg-lime font-bold text-ink">{i + 1}</span>
                <div>
                  <b className="font-display text-[20px]">{a}</b>
                  <div className="mt-1 text-[15px] leading-[1.5] text-mute">{b}</div>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative mt-8 hidden aspect-[16/9] overflow-hidden rounded-[26px] md:block">
            <Image src="/img/hero-dark.webp" alt="Mohit Walia" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="w-full flex-[1.3_1_560px] rounded-[28px] bg-white p-6 text-ink md:rounded-[32px] md:p-[clamp(26px,3.5vw,48px)]">
          <ContactForm />
        </div>
      </Section>
      <Section id="faq" className="bg-paper text-ink">
        <SectionHead eyebrow="Questions" title="Before you write" text="A few answers about timing, the stack, and how a project starts." />
        <FaqList items={FAQ_CONTACT} />
      </Section>
    </InnerPage>
  );
}
