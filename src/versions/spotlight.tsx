import Image from "next/image";
import {
  ALL_REVIEWS,
  INTRO,
  PILLARS,
  PROJECTS,
  SERVICES,
  STATS,
  STEPS,
  TECH,
  CHAT,
} from "@/lib/data";
import { Btn, Eyebrow, H2, Section, Tags } from "@/components/ui";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Typing } from "@/components/typing";
import { Marquee } from "@/components/marquee";
import { Slider } from "@/components/slider";
import { AiSection } from "@/components/ai-section";

function Hero() {
  return (
    <>
    <SiteHeader variant="spotlight" />
    <div id="top" className="bg-ink text-paper">
      <main className="flex flex-wrap items-end gap-x-10 gap-y-8 px-5 pt-8 md:px-[5%] md:pt-[clamp(32px,5vw,72px)]">
        <section className="hero-in flex min-w-0 flex-[1_1_480px] flex-col items-start gap-6 pb-2 md:gap-7 md:pb-[clamp(32px,5vw,72px)]">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3a3f3a] px-4 py-2 text-[13.5px] md:text-[14px]">
            <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
            Available for new projects
          </span>
          <h1 className="m-0 font-display text-[46px] font-bold leading-none tracking-[-0.035em] md:text-[clamp(46px,6.6vw,96px)]">
            Claude &amp; ChatGPT.
            <br />
            <span className="text-lime">Scale your <Typing words={["ideas", "startup", "product", "business"]} /></span>
            <br />
            with AI.
          </h1>
          <p className="m-0 max-w-[500px] text-[16.5px] leading-[1.6] text-mute md:text-[18px]">{INTRO}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Btn href="#projects" tone="lime">View my work →</Btn>
            <Btn href={CHAT} tone="outline-paper">Let&rsquo;s build together</Btn>
          </div>
        </section>
        <section className="relative mx-auto flex h-[420px] w-full max-w-[440px] flex-[1_1_380px] items-end justify-center md:mx-0 md:h-[clamp(420px,46vw,660px)] md:max-w-none">
          <div className="absolute inset-x-[6%] bottom-0 top-[6%] rounded-t-[999px] bg-lime" />
          <Image
            src="/me.webp"
            alt="Mohit Walia"
            width={894}
            height={1100}
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="relative z-10 h-full w-auto max-w-full object-contain object-bottom"
          />
        </section>
      </main>
      <dl className="m-0 mt-0 grid grid-cols-2 border-t border-line md:flex md:flex-wrap">
        {STATS.map((s, i) => (
          <div
            key={s.value}
            className={`flex-[1_1_220px] border-line px-5 py-5 md:px-[5%] md:py-7 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} md:border-r md:last:border-r-0`}
          >
            <dt className="font-display text-[24px] font-bold text-lime md:text-[34px]">{s.value}</dt>
            <dd className="m-0 text-[13px] text-mute md:text-[14px]">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
    </>
  );
}

function Strip() {
  return (
    <div aria-hidden="true" className="bg-lime py-[18px] font-display text-[15px] font-semibold text-ink md:py-5 md:text-[17px]">
      <Marquee seconds={40}>
        {TECH.map((t) => (
          <span key={t} className="whitespace-nowrap">{t}</span>
        ))}
      </Marquee>
    </div>
  );
}

function About() {
  return (
    <Section id="about" className="bg-ink" innerClassName="flex flex-wrap gap-10 md:gap-[clamp(32px,6vw,96px)]">
      <div className="flex-[1_1_380px]">
        <Eyebrow className="text-lime">About me</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">I put Claude and ChatGPT to work inside real products.</H2>
      </div>
      <div className="flex flex-[1_1_420px] flex-col gap-6">
        <p className="m-0 text-[16.5px] leading-[1.65] text-mute md:text-[18px]">
          AI is now part of how every industry works. I help founders and teams use Claude and ChatGPT where they save real time: support, documents, sales and internal tools. Then I build the Next.js product and integrations around them so it keeps working.
        </p>
        <ul className="m-0 list-none p-0">
          {PILLARS.map((p) => (
            <li key={p.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-4 last:border-b">
              <b className="font-display text-[19px] text-paper md:text-[21px]">{p.title}</b>
              <span className="text-[14.5px] text-mute md:max-w-[320px]">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-ink pt-0 md:pt-0">
      <div className="mb-8 md:mb-12">
        <Eyebrow className="text-lime">What I do</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Services I offer</H2>
      </div>
      <ul className="m-0 list-none p-0">
        {SERVICES.map((s, i) => (
          <li key={s.name} className="border-t border-line last:border-b">
            <a
              href={CHAT}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center gap-x-6 gap-y-3 py-5 text-paper no-underline md:py-7"
            >
              <span className="w-9 font-display text-[14px] font-bold text-lime">0{i + 1}</span>
              <b className="min-w-0 flex-[1_1_240px] font-display text-[22px] md:text-[28px]">{s.name}</b>
              <span className="hidden max-w-[420px] flex-[2_1_300px] text-[15px] leading-[1.55] text-mute lg:block">{s.description}</span>
              <span className="hidden sm:block"><Tags items={s.tags} className="border border-line text-mute" /></span>
              <span aria-hidden="true" className="ml-auto flex size-11 items-center justify-center rounded-full border-[1.5px] border-[#3a3f3a] text-[18px] transition-colors group-hover:bg-lime group-hover:text-ink">→</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" className="bg-deep">
      <div className="mb-8 md:mb-12">
        <Eyebrow className="text-lime">Featured projects</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Some of my recent work</H2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {PROJECTS.map((p, i) => (
          <article key={p.name} className="flex flex-col overflow-hidden rounded-[24px] bg-card md:rounded-[28px]">
            <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`} className="block p-3 pb-0">
              <Image
                src={p.image}
                alt={`${p.name} website`}
                width={1000}
                height={447}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="block aspect-[16/10] w-full rounded-2xl object-cover object-top"
              />
            </a>
            <div className="flex flex-1 flex-col items-start gap-3 p-6">
              <span className="font-display text-[13px] font-bold text-lime">0{i + 1} · {p.category}</span>
              <h3 className="m-0 font-display text-[28px]">{p.name}</h3>
              <p className="m-0 flex-1 text-[15px] leading-[1.6] text-mute">{p.description}</p>
              <Btn href={p.href} tone="outline-paper">View project ↗</Btn>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section id="process" className="bg-ink">
      <div className="mb-8 md:mb-12">
        <Eyebrow className="text-lime">How I work</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Four steps, no surprises</H2>
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.name} className="border-t-[3px] border-lime pt-5">
            <div className="mb-3 font-display text-[14px] font-bold text-lime">0{i + 1}</div>
            <b className="mb-2 block font-display text-[24px]">{s.name}</b>
            <p className="m-0 text-[15px] leading-[1.6] text-mute">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials" className="bg-deep">
      <div className="mb-8 md:mb-12">
        <Eyebrow className="text-lime">Client feedback</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">What clients say</H2>
      </div>
      <Slider label="Client reviews" tone="dark">
        {ALL_REVIEWS.map((r, i) => (
          <figure key={r.quote} className={i === 0 ? "m-0 flex w-full flex-col justify-between gap-6 rounded-[24px] bg-lime p-6 text-ink md:rounded-[28px] md:p-8" : "m-0 flex w-full flex-col justify-between gap-6 rounded-[24px] border border-line p-6 md:rounded-[28px] md:p-8"}>
            <figcaption className={i === 0 ? "text-[14px] font-semibold" : "text-[14px] text-lime"}>★★★★★ {r.rating}</figcaption>
            <blockquote className={`m-0 font-display leading-[1.3] ${r.quote.length > 120 ? "text-[19px] md:text-[21px]" : "text-[22px] md:text-[26px]"}`}>“{r.quote}”</blockquote>
            <span className={i === 0 ? "text-[13px] opacity-70" : "text-[13px] text-mute"}>{r.job}</span>
          </figure>
        ))}
      </Slider>
    </Section>
  );
}

function Cta() {
  return (
    <Section id="contact" className="bg-ink pt-0 md:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] border border-[#3a3f3a] p-6 py-9 md:rounded-[36px] md:p-[clamp(32px,5vw,72px)]">
        <div className="flex-[1_1_420px]">
          <H2 className="text-[36px] md:text-[clamp(36px,4.6vw,64px)]">Have a project in mind?</H2>
          <p className="mb-0 mt-4 max-w-[460px] text-[16px] leading-[1.55] text-mute md:text-[18px]">
            Tell me what you want to ship. I reply on WhatsApp, usually the same day.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Btn href={CHAT} tone="lime">Let&rsquo;s talk</Btn>
          <Btn href="#projects" tone="outline-paper">View my work</Btn>
        </div>
      </div>
    </Section>
  );
}

export function SpotlightHome() {
  return (
    <>
      <Hero />
      <Strip />
      <About />
      <AiSection variant="spotlight" />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <Cta />
      <SiteFooter current="spotlight" tone="deep" />
    </>
  );
}
