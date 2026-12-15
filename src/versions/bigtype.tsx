import Image from "next/image";
import {
  ALL_REVIEWS,
  INTRO,
  PILLARS,
  PROJECTS,
  SERVICES,
  STATS,
  STEPS,
  CHAT,
} from "@/lib/data";
import { Btn, Eyebrow, Section } from "@/components/ui";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Typing } from "@/components/typing";
import { Marquee } from "@/components/marquee";
import { Slider } from "@/components/slider";
import { AiSection } from "@/components/ai-section";

const BAND = ["Claude", "ChatGPT", "AI assistants", "Automation", "Web apps", "API integration"];

function Hero() {
  return (
    <>
    <SiteHeader variant="bigtype" />
    <div id="top" className="bg-ink text-paper">
      <main className="hero-in px-5 pb-0 pt-6 text-center md:px-[5%] md:pt-10">
        <p className="m-0 font-display text-[20px] md:text-[26px]">
          Hi, I&rsquo;m Mohit. <Typing words={["Claude & ChatGPT builder.", "AI automation expert.", "Full stack developer."]} />
        </p>
        <h1 className="m-0 mt-2 font-display text-[clamp(44px,11.5vw,156px)] font-bold uppercase leading-[0.92] tracking-[-0.04em] text-lime md:text-[clamp(48px,10.5vw,156px)]">
          Build with AI
        </h1>
        <div className="mx-auto mt-8 grid max-w-[1200px] grid-cols-1 items-end gap-8 md:mt-6 md:grid-cols-[1fr_1.1fr_1fr] md:gap-6">
          <div className="order-2 flex flex-col items-center gap-5 pb-4 text-center md:order-1 md:items-start md:pb-10 md:text-left">
            <p className="m-0 max-w-[340px] text-[16px] leading-[1.6] text-mute">{INTRO}</p>
            <Btn href="#projects" tone="lime">View my work →</Btn>
          </div>
          <div className="order-1 mx-auto flex h-[340px] w-full max-w-[400px] items-end justify-center md:order-2 md:h-[clamp(340px,38vw,560px)] md:max-w-none">
            <Image
              src="/me.webp"
              alt="Mohit Walia"
              width={894}
              height={1100}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="h-full w-auto max-w-full object-contain object-bottom"
            />
          </div>
          <dl className="order-3 m-0 grid grid-cols-3 gap-3 pb-6 text-center md:flex md:flex-col md:items-end md:gap-5 md:pb-10 md:text-right">
            {STATS.slice(1).map((s) => (
              <div key={s.value}>
                <dt className="font-display text-[26px] font-bold md:text-[40px]">{s.value}</dt>
                <dd className="m-0 text-[12.5px] text-mute md:text-[14px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
      <div aria-hidden="true" className="bg-lime py-4 font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-ink md:text-[16px]">
        <Marquee seconds={30}>
          {BAND.map((b) => (
            <span key={b} className="flex items-center gap-x-10 whitespace-nowrap md:gap-x-[60px]">
              {b}
              <span>✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
    </>
  );
}

function About() {
  return (
    <Section id="about" className="bg-ink">
      <p className="m-0 mb-12 max-w-[1100px] font-display text-[clamp(30px,5vw,68px)] font-bold leading-[1.08] tracking-[-0.03em] md:mb-16">
        I put <span className="text-lime">Claude and ChatGPT to work</span> inside your product and your daily operations.
      </p>
      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3 md:gap-8">
        {PILLARS.map((p, i) => (
          <li key={p.title} className="border-t border-[#3a3f3a] pt-5">
            <div className="mb-3 font-display text-[14px] font-bold text-lime">0{i + 1}</div>
            <b className="mb-2 block font-display text-[24px]">{p.title}</b>
            <p className="m-0 text-[15px] leading-[1.6] text-mute">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-lime text-ink">
      <Eyebrow>What I do</Eyebrow>
      <ul className="m-0 list-none p-0">
        {SERVICES.map((s, i) => (
          <li key={s.name} className="border-t-2 border-ink last:border-b-2">
            <a
              href={CHAT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-ink no-underline transition-opacity hover:opacity-70 md:py-5"
            >
              <span className="font-display text-[clamp(26px,4.6vw,64px)] font-bold uppercase leading-[1.05] tracking-[-0.03em]">
                <span className="mr-3 text-[0.35em] align-middle">0{i + 1}</span>
                {s.name}
              </span>
              <span className="text-[14px] font-medium md:max-w-[300px] md:text-[15px]">{s.tags.join(" · ")} ↗</span>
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
      <Eyebrow className="text-lime">Featured projects</Eyebrow>
      <div className="flex flex-col gap-4 md:gap-6">
        {PROJECTS.map((p, i) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block min-h-[260px] overflow-hidden rounded-[24px] text-paper no-underline md:min-h-[420px] md:rounded-[32px]"
          >
            <Image
              src={p.image}
              alt={`${p.name} website`}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 md:p-9">
              <div>
                <span className="font-display text-[13px] font-bold text-lime">0{i + 1} · {p.category}</span>
                <div className="font-display text-[clamp(40px,8vw,120px)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">{p.name}</div>
              </div>
              <p className="m-0 max-w-[340px] text-[14.5px] leading-[1.5] text-paper/85">{p.description}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Stats() {
  return (
    <Section className="bg-paper text-ink">
      <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.value}>
            <dt className="font-display text-[clamp(34px,6vw,84px)] font-bold leading-none tracking-[-0.04em]">{s.value}</dt>
            <dd className="m-0 mt-2 text-[14px] text-body md:text-[16px]">{s.label}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials" className="bg-ink">
      <h2 className="m-0 mb-10 font-display text-[clamp(44px,9vw,128px)] font-bold uppercase leading-[0.95] tracking-[-0.04em] md:mb-14">
        Kind <span className="text-lime">words</span>
      </h2>
      <Slider label="Client reviews" tone="dark">
        {ALL_REVIEWS.map((r) => (
          <figure key={r.quote} className="m-0 flex w-full flex-col justify-between gap-5 rounded-[24px] border-[1.5px] border-lime p-6 md:rounded-[28px] md:p-8">
            <figcaption className="text-[13.5px] text-lime">★★★★★ {r.rating} · {r.job}</figcaption>
            <blockquote className={`m-0 font-display leading-[1.3] ${r.quote.length > 120 ? "text-[19px] md:text-[21px]" : "text-[22px] md:text-[26px]"}`}>“{r.quote}”</blockquote>
          </figure>
        ))}
      </Slider>
    </Section>
  );
}

function Process() {
  return (
    <Section id="process" className="bg-lime text-ink">
      <Eyebrow>How I work</Eyebrow>
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.name} className="rounded-[24px] bg-ink p-6 text-paper md:min-h-[260px] md:rounded-[28px] md:p-7">
            <div className="mb-8 font-display text-[44px] font-bold leading-none text-lime md:text-[56px]">0{i + 1}</div>
            <b className="mb-2 block font-display text-[24px]">{s.name}</b>
            <p className="m-0 text-[15px] leading-[1.55] text-mute">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Cta() {
  return (
    <section id="contact" className="overflow-hidden bg-ink px-5 py-16 text-center md:px-[5%] md:py-[clamp(72px,9vw,140px)]">
      <a
        href={CHAT}
        target="_blank"
        rel="noopener noreferrer"
        className="block font-display text-[clamp(52px,15vw,240px)] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-lime no-underline transition-opacity hover:opacity-80"
      >
        Let&rsquo;s talk
      </a>
      <p className="mx-auto mb-7 mt-6 max-w-[460px] text-[16px] leading-[1.55] text-mute md:text-[18px]">
        Have a project in mind? Tell me what you want to ship. I reply on WhatsApp, usually the same day.
      </p>
      <div className="mx-auto max-w-[360px]">
        <Btn href={CHAT} tone="lime">Message me on WhatsApp</Btn>
      </div>
    </section>
  );
}

export function BigTypeHome() {
  return (
    <>
      <Hero />
      <About />
      <AiSection variant="bigtype" />
      <Services />
      <Projects />
      <Stats />
      <Testimonials />
      <Process />
      <Cta />
      <SiteFooter current="bigtype" tone="deep" />
    </>
  );
}
