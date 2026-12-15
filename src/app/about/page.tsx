import type { Metadata } from "next";
import Image from "next/image";
import { FAQ_ABOUT } from "@/lib/content";
import { TECH, CHAT } from "@/lib/data";
import { Btn, Eyebrow, H2, Section, cx } from "@/components/ui";
import { Chip, FaqList, IconDot, InnerPage, SectionHead } from "@/components/inner";

export const metadata: Metadata = {
  title: "About",
  description: "Mohit Walia is a full-stack developer and technical consultant building web apps, AI-powered platforms and automation systems for businesses worldwide.",
};

const STATS = [["5+", "Years experience"], ["250+", "Projects delivered"], ["100%", "Job success"], ["Top Rated", "Plus on Upwork"]];
const JOURNEY = [
  ["2018", "Started My Journey", "Began learning web development and built my first few projects."],
  ["2020–2021", "Freelancing", "Worked with international clients and delivered multiple web applications."],
  ["2022–2023", "Senior Developer", "Handled complex projects, led small teams, and shipped products with multiple technologies."],
  ["2024–Present", "Technical Consultant", "Helping businesses build, automate, and scale their digital products."],
];
const VALUES = [
  ["Solve real problems", "I focus on building solutions that create real value and make operations simpler.", "bg-ink text-paper", "text-lime"],
  ["Long-term relationships", "I believe in clear communication, transparency, and long-term collaborations.", "bg-lime text-ink", "text-ink"],
  ["Continuous learning", "I stay up to date with new technologies and constantly improve my craft.", "bg-white text-ink", "text-green"],
  ["Quality first", "Clean code, scalable architecture, and attention to detail in every project.", "bg-soft text-ink", "text-ink"],
];
const WHY = [
  ["Global clients", "Work with teams in the UK, US, Australia, India, and beyond."],
  ["Flexible time", "Calls scheduled in India Standard Time, with overlap for US and UK hours."],
  ["Regular updates", "Clear communication and a progress record you can follow."],
  ["Team collaboration", "I work independently or alongside your existing team."],
];
const MORE_TECH = ["JavaScript", "Express", "Redis", "Git", "PHP", "Vue.js", "Linux", "Webflow", "Shopify"];

export default function Page() {
  const tech = [...TECH, ...MORE_TECH];
  return (
    <InnerPage active="About">
      <div className="bg-paper text-ink">
        <main className="mx-auto max-w-[1440px] px-5 pb-8 pt-6 md:px-[5%] md:pb-10 md:pt-[clamp(24px,4vw,64px)]">
          <div className="text-center">
            <Chip>About me · Himachal Pradesh, India</Chip>
            <h1 className="mx-auto mb-0 mt-7 max-w-[1200px] font-display text-[clamp(40px,7.4vw,112px)] leading-[1.08] tracking-[-0.045em]">
              Turning ideas{" "}
              <span className="relative mx-[.12em] inline-block h-[clamp(52px,6.4vw,96px)] w-[clamp(100px,13vw,200px)] -translate-y-[.06em] overflow-hidden rounded-full bg-lime align-middle">
                <Image src="/me.webp" alt="Mohit Walia" fill sizes="200px" priority className="object-cover object-[50%_10%]" />
              </span>{" "}
              into AI-powered{" "}
              <span className="mx-[.12em] inline-flex h-[clamp(52px,6.4vw,96px)] w-[clamp(84px,10vw,150px)] -translate-y-[.06em] items-center justify-center rounded-full bg-ink align-middle text-[.5em] text-lime" aria-hidden="true">
                &lt;/&gt;
              </span>{" "}
              solutions.
            </h1>
            <p className="mx-auto mb-0 mt-7 max-w-[660px] text-[17px] leading-[1.6] text-body md:text-[19px]">
              I&rsquo;m Mohit Walia, an AI developer and full-stack engineer. I build with Claude and ChatGPT, and I pair them with modern web applications and automation systems for startups and businesses worldwide.
            </p>
            <div className="mx-auto mt-7 flex max-w-[420px] flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
              <Btn href={CHAT} tone="ink">Let&rsquo;s work together</Btn>
              <Btn href="/#projects" tone="outline-ink">View my work</Btn>
            </div>
            <ul className="m-0 mt-8 flex list-none flex-wrap justify-center gap-2.5 p-0">
              {["Next.js", "React", "Node.js", "AI & automation", "Shopify", "WordPress"].map((t) => (
                <li key={t}><Chip>{t}</Chip></li>
              ))}
            </ul>
          </div>
          <dl className="m-0 mt-12 grid grid-cols-2 rounded-[28px] bg-lime py-3 md:mt-14 md:flex md:rounded-[36px] md:py-7">
            {STATS.map(([a, b], i) => (
              <div key={a} className={cx("px-5 py-3.5 md:flex-1 md:px-10", i % 2 ? "border-l-2 border-ink" : "", i > 0 && "md:border-l-2 md:border-ink", i >= 2 && "border-t-2 border-ink md:border-t-0")}>
                <dt className="whitespace-nowrap font-display text-[clamp(28px,3.6vw,52px)] font-bold leading-none tracking-[-0.04em]">{a}</dt>
                <dd className="m-0 mt-1.5 text-[14px] font-semibold md:text-[15px]">{b}</dd>
              </div>
            ))}
          </dl>
        </main>
      </div>

      <Section id="story" className="bg-white text-ink" innerClassName="flex flex-wrap gap-3.5 md:gap-5">
        <div className="flex flex-[1_1_380px] flex-col justify-between gap-10 rounded-[28px] bg-ink p-6 text-paper md:rounded-[32px] md:p-14">
          <Eyebrow className="text-lime">My story</Eyebrow>
          <H2 className="text-[34px] md:text-[clamp(34px,4vw,56px)]">From curiosity to a career in tech</H2>
          <div className="font-display text-[26px] font-bold text-lime md:text-[28px]">Mohit Walia</div>
        </div>
        <div className="flex flex-[1.3_1_460px] flex-col gap-5 rounded-[28px] bg-paper p-6 text-[16.5px] leading-[1.7] text-body md:gap-[22px] md:rounded-[32px] md:p-14 md:text-[18px]">
          <p className="m-0">My journey into technology started with a simple curiosity about how websites and apps work. What began as a hobby gradually turned into a career, and today much of my work is putting Claude and ChatGPT to use inside real products and workflows, from support assistants to document tools and automation.</p>
          <p className="m-0">Over the years I&rsquo;ve had the opportunity to work with start-ups, agencies, and established businesses across the US, UK, Australia, and India, helping them design, develop, and scale their digital products.</p>
          <p className="m-0">AI is moving fast and is now leading change in almost every industry, so I keep learning the latest Claude and ChatGPT capabilities and use them only where they give a measurable result. The goal is clean, maintainable solutions that help businesses grow.</p>
        </div>
        <div className="relative min-h-[260px] flex-[1_1_100%] overflow-hidden rounded-[28px] md:min-h-[460px] md:rounded-[32px]">
          <Image src="/img/about.webp" alt="Mohit Walia working on a laptop" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_30%]" />
        </div>
      </Section>

      <Section id="journey" className="bg-ink text-paper">
        <SectionHead dark eyebrow="My journey" title="Experience & growth" text="A quick look at my professional journey and how I've grown over the years." />
        <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {JOURNEY.map(([y, t, d], i) => (
            <li key={y} className={cx("flex min-h-[250px] flex-col justify-between gap-10 rounded-[26px] p-6 md:min-h-[280px] md:rounded-[28px] md:p-7", i === 3 ? "bg-lime text-ink" : "bg-card text-paper")}>
              <div className={cx("font-display text-[clamp(30px,3vw,42px)] font-bold tracking-[-0.03em]", i === 3 ? "" : "text-lime")}>{y}</div>
              <div>
                <b className="font-display text-[24px]">{t}</b>
                <p className="m-0 mt-2.5 text-[15.5px] leading-[1.6] opacity-80">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="values" className="bg-paper text-ink">
        <SectionHead eyebrow="What drives me" title="My values" text="These principles guide my work and help me deliver the best results." />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {VALUES.map(([t, d, c, ac], i) => (
            <li key={t} className={cx("flex min-h-[270px] flex-col justify-between gap-10 rounded-[26px] p-6 md:min-h-[300px] md:rounded-[28px] md:p-7", c)}>
              <div className={cx("font-display text-[52px] font-bold leading-none", ac)}>0{i + 1}</div>
              <div>
                <b className="font-display text-[24px] leading-[1.15]">{t}</b>
                <p className="m-0 mt-2.5 text-[15.5px] leading-[1.6] opacity-85">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tech" className="bg-ink text-paper">
        <SectionHead dark eyebrow="Tech stack" title="Technologies I work with" text="Always learning." />
        <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0 md:gap-3">
          {tech.map((t, i) => (
            <li key={t} className={cx("rounded-full border px-5 py-3 font-display text-[16px] font-semibold md:px-6 md:py-3.5 md:text-[19px]", i % 5 === 0 ? "border-transparent bg-lime text-ink" : "border-line bg-card text-paper")}>
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="why" className="bg-paper text-ink" innerClassName="flex flex-wrap gap-3.5 md:gap-5">
        <div className="relative flex min-h-[420px] flex-[1_1_380px] flex-col justify-between gap-8 overflow-hidden rounded-[28px] bg-ink p-6 text-paper md:rounded-[32px] md:p-14">
          <div className="relative z-10">
            <Eyebrow className="text-lime">How I work</Eyebrow>
            <H2 className="text-[34px] md:text-[clamp(34px,4vw,56px)]">Why clients work with me</H2>
          </div>
          <p className="relative z-10 m-0 max-w-[420px] text-[16.5px] leading-[1.6] text-[#b9bfb6] md:text-[17px]">I work with clients worldwide and adapt to different timezones and workflows to ensure smooth collaboration.</p>
        </div>
        <ul className="m-0 grid flex-[1.4_1_520px] list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 md:gap-5">
          {WHY.map(([t, d], i) => (
            <li key={t} className={cx("flex min-h-[210px] flex-col justify-between gap-7 rounded-[26px] p-6 md:min-h-[230px] md:rounded-[28px] md:p-7", i % 3 ? "bg-white" : "bg-soft")}>
              <IconDot dark>✓</IconDot>
              <div>
                <b className="font-display text-[23px]">{t}</b>
                <p className="m-0 mt-2 text-[15.5px] leading-[1.55] text-body">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="relative min-h-[260px] flex-[1_1_100%] overflow-hidden rounded-[28px] md:min-h-[440px] md:rounded-[32px]">
          <Image src="/img/process.webp" alt="Mohit Walia explaining a project to a client" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_35%]" />
        </div>
      </Section>

      <Section id="faq" className="bg-white text-ink">
        <SectionHead eyebrow="Questions" title="Frequently asked questions" text="A few answers before we talk. If yours is not here, send it on WhatsApp." />
        <FaqList items={FAQ_ABOUT} />
      </Section>
    </InnerPage>
  );
}
