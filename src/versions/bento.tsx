import Image from "next/image";
import {
  FEATURED_REVIEW,
  INTRO,
  PILLARS,
  PROJECTS,
  REVIEWS,
  SERVICES,
  STEPS,
  TECH,
  UPWORK,
} from "@/lib/data";
import { Btn, Eyebrow, H2, Section, Tags, cx } from "@/components/ui";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const BENTO_CARDS = [
  { span: "sm:col-span-2", bg: "bg-card2", fg: "text-paper", ac: "text-lime" },
  { span: "", bg: "bg-lime", fg: "text-ink", ac: "text-ink" },
  { span: "", bg: "bg-white", fg: "text-ink", ac: "text-green" },
  { span: "", bg: "bg-card", fg: "text-paper", ac: "text-lime" },
  { span: "", bg: "bg-soft", fg: "text-ink", ac: "text-ink" },
  { span: "sm:col-span-2", bg: "bg-white", fg: "text-ink", ac: "text-green" },
  { span: "sm:col-span-2", bg: "bg-lime", fg: "text-ink", ac: "text-ink" },
  { span: "sm:col-span-2", bg: "bg-card", fg: "text-paper", ac: "text-lime" },
];

function Hero() {
  return (
    <div id="top" className="flex flex-col bg-paper text-ink">
      <SiteHeader variant="bento" />
      <main className="flex flex-wrap gap-3.5 px-5 pb-8 pt-1 md:gap-5 md:px-[5%]">
        <section className="flex min-w-0 flex-[999_1_620px] flex-col gap-3.5 md:gap-5">
          <div className="flex flex-1 flex-col justify-between gap-5 rounded-[28px] bg-white p-6 md:gap-7 md:rounded-[32px] md:p-[clamp(24px,4vw,56px)]">
            <span className="text-[13.5px] font-semibold md:text-[15px]">
              Full stack developer · Himachal Pradesh, India
            </span>
            <h1 className="m-0 font-display text-[44px] leading-[1.02] tracking-[-0.035em] md:text-[clamp(44px,6.4vw,92px)] md:leading-none">
              I turn ideas into{" "}
              <span className="rounded-[10px] bg-lime px-2 md:rounded-[14px] md:px-3">working</span>{" "}
              products.
            </h1>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <p className="m-0 max-w-[420px] text-[16.5px] leading-[1.6] text-body md:text-[17px]">
                {INTRO}
              </p>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                <Btn href="#projects" tone="ink">View my work</Btn>
                <Btn href="#contact" tone="outline-ink">Book a call</Btn>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-2.5 md:flex md:gap-5">
            <div className="rounded-[20px] bg-ink p-4 text-paper md:flex-[1_1_180px] md:rounded-3xl md:p-6">
              <div className="font-display text-[30px] font-bold text-lime md:text-[42px]">250+</div>
              <div className="text-[12px] leading-[1.3] md:text-[14px]">projects delivered</div>
            </div>
            <div className="rounded-[20px] bg-soft p-4 md:flex-[1_1_180px] md:rounded-3xl md:p-6">
              <div className="font-display text-[30px] font-bold md:text-[42px]">100%</div>
              <div className="text-[12px] leading-[1.3] md:text-[14px]">
                job success<span className="hidden md:inline"> on Upwork</span>
              </div>
            </div>
            <div className="rounded-[20px] bg-white p-4 md:flex-[1_1_180px] md:rounded-3xl md:p-6">
              <div className="font-display text-[30px] font-bold md:text-[42px]">5+</div>
              <div className="text-[12px] leading-[1.3] md:text-[14px]">
                <span className="md:hidden">years experience</span>
                <span className="hidden md:inline">years experience</span>
              </div>
            </div>
          </div>
        </section>
        <section className="relative min-h-[440px] flex-[1_1_400px] overflow-hidden rounded-[28px] bg-lime md:min-h-[620px] md:rounded-[32px]">
          <div className="absolute inset-x-0 bottom-0 top-14">
            <Image
              src="/me.webp"
              alt="Mohit Walia"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain object-bottom md:object-cover"
            />
          </div>
          <div className="absolute left-4 top-4 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper md:left-[22px] md:top-[22px] md:px-[18px] md:py-3 md:text-[14px]">
            ★ Top Rated Plus
          </div>
          <div className="absolute inset-x-3.5 bottom-3.5 flex flex-wrap justify-between gap-2 rounded-2xl bg-white px-3.5 py-3 text-[12.5px] font-semibold md:inset-x-[22px] md:bottom-[22px] md:rounded-[20px] md:px-5 md:py-4 md:text-[14px]">
            <span>Next.js</span>
            <span>React</span>
            <span>Node.js</span>
            <span>AI</span>
            <span>Automation</span>
          </div>
        </section>
      </main>
    </div>
  );
}

function TechStrip() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-wrap justify-center gap-y-1.5 bg-ink px-5 py-[18px] font-display text-[16px] font-medium text-paper md:gap-y-2 md:px-[5%] md:py-5 md:text-[18px]"
    >
      {TECH.slice(0, 8).map((t) => (
        <span key={t} className="whitespace-nowrap">
          {t}
          <span className="mx-3 text-lime md:ml-[30px] md:mr-[30px]">✦</span>
        </span>
      ))}
    </div>
  );
}

function About() {
  return (
    <Section id="about" className="bg-white text-ink" innerClassName="flex flex-col items-center gap-10 md:flex-row md:flex-wrap md:gap-12">
      <div className="relative min-h-[340px] w-full flex-[1_1_400px] overflow-hidden rounded-[28px] bg-lime md:min-h-[520px] md:rounded-[40px]">
        <div className="absolute -right-12 -top-12 size-40 rounded-full bg-ink md:-right-[60px] md:-top-[60px] md:size-60" />
        <Image
          src="/me.webp"
          alt="Mohit Walia"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-contain object-bottom"
        />
        <div className="absolute bottom-5 left-5 rounded-2xl bg-white px-[18px] py-3.5 text-[14px] font-semibold">
          ● Available for new projects
        </div>
      </div>
      <div className="flex w-full flex-[1_1_440px] flex-col gap-[22px]">
        <div>
          <Eyebrow className="text-green">About me</Eyebrow>
          <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">I build software that stays clear as it grows.</H2>
        </div>
        <p className="m-0 text-[16.5px] leading-[1.65] text-body md:text-[18px]">
          I partner with founders and teams to design, build, and automate the software their business runs on. The work covers the interface people use and the systems behind it.
        </p>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0 md:gap-[22px]">
          {PILLARS.map((p) => (
            <li key={p.title} className="flex items-start gap-3.5 rounded-[18px] bg-paper p-4 md:gap-4 md:px-5 md:py-[18px]">
              <span className="flex size-8 flex-none items-center justify-center rounded-full bg-lime text-[14px] font-bold md:size-[34px]">✓</span>
              <div>
                <b className="font-display text-[17px] md:text-[18px]">{p.title}</b>
                <div className="mt-0.5 text-[14px] leading-[1.5] text-body md:text-[15px]">{p.text}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-ink text-paper">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-6 md:mb-10">
        <div>
          <Eyebrow className="text-lime">What I do</Eyebrow>
          <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Services I offer</H2>
        </div>
        <div className="hidden md:block">
          <Btn href={UPWORK} tone="lime" block={false}>Discuss your project →</Btn>
        </div>
      </div>
      <ul className="m-0 grid list-none grid-flow-dense grid-cols-1 gap-2.5 p-0 sm:grid-cols-2 md:gap-[18px] lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const c = BENTO_CARDS[i];
          return (
            <li key={s.name} className={cx("flex", c.span)}>
              <a
                href={UPWORK}
                target="_blank"
                rel="noopener noreferrer"
                className={cx(
                  "flex min-h-[230px] w-full flex-col justify-between gap-7 rounded-[24px] p-[22px] no-underline transition-transform hover:-translate-y-0.5 md:rounded-[28px] md:p-7",
                  c.bg,
                  c.fg,
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cx("font-display text-[14px] font-bold md:text-[15px]", c.ac)}>0{i + 1}</span>
                  <span aria-hidden="true" className="flex size-[38px] items-center justify-center rounded-full border-[1.5px] border-current md:size-10">↗</span>
                </div>
                <div>
                  <b className="mb-2 block font-display text-[24px] md:text-[26px]">{s.name}</b>
                  <span className="mb-3.5 block text-[14.5px] leading-[1.55] opacity-80 md:text-[15px]">{s.description}</span>
                  <Tags items={s.tags} className="bg-[rgba(127,127,127,.18)]" />
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 md:hidden">
        <Btn href={UPWORK} tone="lime">Discuss your project →</Btn>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" className="bg-paper pb-6 text-ink md:pb-6">
      <div className="mb-8 md:mb-14">
        <Eyebrow className="text-green">Featured projects</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Some of my recent work</H2>
      </div>
      {PROJECTS.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <article key={p.name} className="mb-11 flex flex-col gap-5 md:mb-[72px] md:flex-row md:items-center md:gap-12">
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${p.name}`}
              className={cx(
                "block rounded-[26px] p-3 md:flex-[1_1_440px] md:rounded-[32px] md:p-[clamp(14px,2vw,26px)]",
                i % 2 === 0 ? "bg-lime" : "bg-ink",
                flip && "md:order-2",
              )}
            >
              <Image
                src={p.image}
                alt={`${p.name} website`}
                width={1000}
                height={447}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="block aspect-[16/10] w-full rounded-2xl object-cover object-top"
              />
            </a>
            <div className="flex flex-col items-start gap-3.5 px-1 md:flex-[1_1_360px] md:gap-4 md:px-0">
              <span className="font-display text-[13px] font-bold text-green md:text-[14px]">
                0{i + 1} · {p.category}
              </span>
              <H2 className="text-[34px] md:text-[clamp(36px,4.4vw,56px)]">{p.name}</H2>
              <p className="m-0 text-[15.5px] leading-[1.6] text-body md:text-[17px]">{p.description}</p>
              <Btn href={p.href} tone="ink">View project ↗</Btn>
            </div>
          </article>
        );
      })}
    </Section>
  );
}

function Process() {
  return (
    <Section id="process" className="bg-ink text-paper">
      <div className="mb-7 md:mb-12">
        <Eyebrow className="text-lime">How I work</Eyebrow>
        <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Four steps, no surprises</H2>
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:gap-[18px] lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s.name}
            className={cx(
              "flex gap-[18px] rounded-3xl p-[22px] md:block md:min-h-[220px] md:rounded-[28px] md:p-7",
              i % 2 === 0 ? "bg-card text-paper" : "bg-lime text-ink lg:mt-7",
            )}
          >
            <div className={cx("min-w-[58px] font-display text-[44px] font-bold leading-none md:text-[54px]", i % 2 === 0 ? "text-lime" : "text-ink")}>
              0{i + 1}
            </div>
            <div>
              <b className="mb-1.5 block font-display text-[22px] md:mb-2 md:mt-3.5 md:text-[24px]">{s.name}</b>
              <p className="m-0 text-[14.5px] leading-[1.55] opacity-85 md:text-[15px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials" className="bg-white text-ink">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5 md:mb-10">
        <div>
          <Eyebrow className="text-green">Client feedback</Eyebrow>
          <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">What clients say</H2>
        </div>
        <div className="text-[15px] text-body">Reviews from completed Upwork contracts</div>
      </div>
      <div className="flex flex-wrap gap-3 md:gap-[18px]">
        <figure className="m-0 flex flex-[2_1_420px] flex-col justify-between gap-5 rounded-3xl bg-ink p-6 text-paper md:gap-7 md:rounded-[32px] md:p-[clamp(26px,3.5vw,48px)]">
          <figcaption className="text-[14px] text-lime md:text-[15px]">
            ★★★★★ {FEATURED_REVIEW.rating} · {FEATURED_REVIEW.job}
          </figcaption>
          <blockquote className="m-0 font-display text-[21px] leading-[1.3] md:text-[clamp(21px,2.3vw,30px)]">
            “{FEATURED_REVIEW.quote}”
          </blockquote>
        </figure>
        <div className="flex flex-[1_1_280px] flex-col gap-3 md:gap-[18px]">
          {REVIEWS.slice(0, 2).map((r, i) => (
            <figure
              key={r.quote}
              className={cx(
                "m-0 flex flex-1 flex-col justify-between gap-3.5 rounded-3xl p-[22px] md:rounded-[28px] md:p-[26px]",
                i === 0 ? "bg-lime" : "bg-paper",
              )}
            >
              <figcaption className="text-[13.5px] md:text-[14px]">★★★★★ {r.rating}</figcaption>
              <blockquote className="m-0 font-display text-[20px] leading-[1.3] md:text-[22px]">“{r.quote}”</blockquote>
              <span className="text-[13px] opacity-70">{r.job}</span>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Cta() {
  return (
    <Section id="contact" className="bg-ink text-paper py-10 md:py-[clamp(48px,6vw,88px)]">
      <div className="flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[28px] bg-lime p-[22px] py-8 text-ink md:rounded-[40px] md:p-[clamp(32px,6vw,80px)]">
        <div className="flex-[1_1_420px]">
          <H2 className="text-[36px] md:text-[clamp(36px,5vw,68px)]">Have a project in mind? Let&rsquo;s build it.</H2>
          <p className="mb-0 mt-[18px] max-w-[460px] text-[16px] leading-[1.55] md:text-[18px]">
            Tell me what you want to ship. I reply on Upwork, usually the same day.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
          <Btn href={UPWORK} tone="ink">Let&rsquo;s talk</Btn>
          <Btn href="#projects" tone="outline-ink">View my work</Btn>
        </div>
      </div>
    </Section>
  );
}

export function BentoHome() {
  return (
    <>
      <Hero />
      <TechStrip />
      <About />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <Cta />
      <SiteFooter current="bento" tone="ink" />
    </>
  );
}
