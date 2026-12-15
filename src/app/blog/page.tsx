import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/content";
import { UPWORK } from "@/lib/data";
import { Btn, Section } from "@/components/ui";
import { InnerPage, Mark, PageHero, StatCard } from "@/components/inner";
import { PostsBrowser } from "@/components/posts-browser";

export const metadata: Metadata = {
  title: "Blog",
  description: "Short, practical posts on scoping, Next.js, automation, and what a freelance build looks like week to week.",
};

export default function Page() {
  const f = POSTS[0];
  const topics = new Set(POSTS.map((p) => p.category)).size;
  return (
    <InnerPage active="Blog">
      <PageHero
        chip="Blog"
        title={<>Notes from <Mark>real builds.</Mark></>}
        text="Short, practical posts on scoping, Next.js, automation, and what a freelance build looks like week to week."
        buttons={<><Btn href="#posts" tone="ink">Browse posts</Btn><Btn href={UPWORK} tone="outline-ink">Ask a question</Btn></>}
        below={
          <div className="flex flex-wrap gap-3.5 md:gap-5">
            <StatCard value={String(POSTS.length)} label="Posts" tone="ink" />
            <StatCard value={String(topics)} label="Topics" tone="soft" />
            <StatCard value="3 min" label="Average read" tone="white" />
          </div>
        }
        right={
          <section className="flex min-h-[440px] flex-[1_1_400px] flex-col justify-between gap-6 rounded-[28px] bg-ink p-6 text-paper md:min-h-[520px] md:rounded-[32px] md:p-10">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-lime px-[18px] py-2.5 text-[14px] font-bold text-ink">Latest</span>
              <span className="text-[14px] text-mute">{f.date} · {f.read}</span>
            </div>
            <div>
              <div className="mb-2.5 text-[14px] font-bold text-lime">{f.category}</div>
              <div className="font-display text-[clamp(28px,3vw,40px)] font-bold leading-[1.1] tracking-[-0.03em]">{f.title}</div>
              <p className="mb-0 mt-4 text-[16px] leading-[1.6] text-[#b9bfb6]">{f.excerpt}</p>
            </div>
            <Btn href={`/blog/${f.slug}`} tone="lime">Read the post →</Btn>
          </section>
        }
      />
      <Section id="posts" className="bg-paper pt-12 text-ink md:pt-20">
        <PostsBrowser posts={POSTS} />
        <p className="sr-only"><Link href="/blog">All posts</Link></p>
      </Section>
    </InnerPage>
  );
}
