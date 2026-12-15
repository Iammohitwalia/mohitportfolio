import Link from "next/link";
import { CHAT } from "@/lib/data";
import { Btn, Eyebrow, H2, Section, cx } from "@/components/ui";

const MODELS = [
  {
    name: "Claude",
    line: "Careful, long-form work",
    best: [
      "Reading contracts, specs and reports in one go",
      "Support assistants that stay inside your policy",
      "Writing in a consistent brand voice",
      "Coding with Claude Code on real projects",
    ],
  },
  {
    name: "ChatGPT",
    line: "Tools, data and everyday workflows",
    best: [
      "Assistants that look things up through function calling",
      "Turning messy text into clean, structured data",
      "Content workflows, Custom GPTs and Projects",
      "Image, voice and file based tasks",
    ],
  },
];

const BUILDS = [
  ["Support assistants", "Answer from your policies and hand over to a person."],
  ["Document tools", "Summaries, comparisons and checks with quoted sources."],
  ["Workflow automation", "Inbox, WhatsApp and back-office tasks, reviewed by a person."],
  ["Docs and data chatbots", "Search your own content with cited answers."],
];

type Variant = "bento" | "spotlight" | "bigtype";

const THEME: Record<
  Variant,
  { section: string; eyebrow: string; sub: string; card: string[]; chip: string; build: string; buildTitle: string; dot: string }
> = {
  bento: {
    section: "bg-paper text-ink",
    eyebrow: "text-green",
    sub: "text-body",
    card: ["bg-ink text-paper", "bg-lime text-ink"],
    chip: "bg-white/10",
    build: "bg-white text-ink",
    buildTitle: "text-ink",
    dot: "bg-lime",
  },
  spotlight: {
    section: "bg-deep text-paper",
    eyebrow: "text-lime",
    sub: "text-mute",
    card: ["bg-lime text-ink", "border border-line bg-card text-paper"],
    chip: "bg-ink/10",
    build: "border border-line text-paper",
    buildTitle: "text-paper",
    dot: "bg-lime",
  },
  bigtype: {
    section: "bg-deep text-paper",
    eyebrow: "text-lime",
    sub: "text-mute",
    card: ["border-[1.5px] border-lime text-paper", "bg-lime text-ink"],
    chip: "bg-white/10",
    build: "border border-[#3a3f3a] text-paper",
    buildTitle: "text-paper",
    dot: "bg-lime",
  },
};

export function AiSection({ variant }: { variant: Variant }) {
  const t = THEME[variant];
  const big = variant === "bigtype";
  return (
    <Section id="ai" className={t.section}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
        <div className="max-w-[820px]">
          <Eyebrow className={t.eyebrow}>My main expertise</Eyebrow>
          {big ? (
            <h2 className="m-0 font-display text-[clamp(40px,7.4vw,104px)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
              Claude <span className="text-lime">&amp;</span> ChatGPT
            </h2>
          ) : (
            <H2 className="text-[34px] md:text-[clamp(34px,4.6vw,60px)]">Claude and ChatGPT, put to work in your business.</H2>
          )}
          <p className={cx("m-0 mt-4 max-w-[640px] text-[16.5px] leading-[1.65] md:text-[18px]", t.sub)}>
            AI is leading change in almost every industry. I use Claude and ChatGPT where they save real time, choose between them by testing your own examples, and build the product around them.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <Btn href={CHAT} tone="lime">Discuss an AI project →</Btn>
          <Btn href="/blog" tone={variant === "bento" ? "outline-ink" : "outline-paper"}>Read how I work</Btn>
        </div>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2 md:gap-5">
        {MODELS.map((m, i) => (
          <li key={m.name} className={cx("flex flex-col gap-5 rounded-[24px] p-6 md:rounded-[32px] md:p-9", t.card[i])}>
            <div>
              <div className="font-display text-[clamp(34px,4vw,52px)] font-bold leading-none tracking-[-0.03em]">{m.name}</div>
              <div className="mt-2 text-[15px] opacity-75">{m.line}</div>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {m.best.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15.5px] leading-[1.5] md:text-[16.5px]">
                  <span aria-hidden="true" className="mt-[0.55em] size-2 flex-none rounded-full bg-current opacity-80" />
                  {b}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <ul className="m-0 mt-3.5 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 md:mt-5 md:gap-5 lg:grid-cols-4">
        {BUILDS.map(([title, text], i) => (
          <li key={title} className={cx("rounded-[22px] p-5 md:rounded-[26px] md:p-6", t.build)}>
            <div className="mb-3 flex items-center gap-2.5 font-display text-[14px] font-bold">
              <span aria-hidden="true" className={cx("size-2.5 rounded-full", t.dot)} />0{i + 1}
            </div>
            <b className="mb-1.5 block font-display text-[20px] leading-[1.15]">{title}</b>
            <p className="m-0 text-[14.5px] leading-[1.55] opacity-75">{text}</p>
          </li>
        ))}
      </ul>
      <p className={cx("m-0 mt-6 text-[14px]", t.sub)}>
        Not sure which one fits? <Link href="/blog/claude-or-chatgpt-how-i-pick" className="font-semibold underline">Here is how I choose.</Link>
      </p>
    </Section>
  );
}
