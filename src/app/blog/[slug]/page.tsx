import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { POSTS, getPost } from "@/lib/content";
import { UPWORK } from "@/lib/data";
import { Btn, Section } from "@/components/ui";
import { Chip, InnerPage, SectionHead } from "@/components/inner";
import { PostCard } from "@/components/posts-browser";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", title: p.title, description: p.excerpt } };
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const blocks: ReactNode[] = [];
  const heads: string[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`ul${blocks.length}`} className="my-6 flex list-none flex-col gap-2.5 rounded-3xl bg-soft p-6 text-[16.5px] leading-[1.55] text-ink md:text-[17px]">
        {bullets.map((b) => (
          <li key={b} className="flex gap-3"><span aria-hidden="true" className="mt-[0.6em] size-2 flex-none rounded-full bg-ink" />{b}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };
  for (const l of post.body) {
    if (l.startsWith("#### ")) {
      flush();
      heads.push(l.slice(5));
      blocks.push(<h2 key={`h${heads.length}`} id={`s${heads.length}`} className="mb-3.5 mt-10 scroll-mt-28 font-display text-[clamp(26px,2.6vw,34px)] leading-[1.15] tracking-[-0.025em] md:mt-11">{l.slice(5)}</h2>);
    } else if (l.startsWith("- ")) bullets.push(l.slice(2));
    else {
      flush();
      blocks.push(<p key={`p${blocks.length}`} className="m-0 mb-[18px] text-[17px] leading-[1.75] text-[#2f342e] md:text-[18.5px]">{l}</p>);
    }
  }
  flush();
  const related = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  return (
    <InnerPage active="Blog">
      <div className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-1 md:px-[5%] md:pb-10">
          <div className="flex flex-col gap-5 rounded-[28px] bg-white p-6 md:gap-6 md:rounded-[32px] md:p-[clamp(28px,4vw,64px)]">
            <div className="flex flex-wrap items-center gap-3 text-[14px] text-body">
              <Link href="/blog" className="text-body no-underline hover:underline">Blog</Link>
              <span aria-hidden="true">/</span>
              <Chip tone="lime">{post.category}</Chip>
              <span>{post.date} · {post.read}</span>
            </div>
            <h1 className="m-0 max-w-[1000px] font-display text-[clamp(34px,5vw,72px)] leading-[1.04] tracking-[-0.035em]">{post.title}</h1>
            <p className="m-0 max-w-[760px] text-[17px] leading-[1.6] text-body md:text-[20px]">{post.excerpt}</p>
          </div>
        </div>
      </div>
      <Section id="article" className="bg-paper pt-0 text-ink md:pt-0" innerClassName="flex flex-wrap items-start gap-8 md:gap-8">
        <article className="min-w-0 flex-[2.2_1_620px] rounded-[28px] bg-white p-6 md:rounded-[32px] md:p-[clamp(28px,4vw,64px)]">
          {blocks}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#dee1d6] pt-7">
            <span className="text-[15px] text-body">Written by Mohit Walia</span>
            <Chip>{post.category}</Chip>
          </div>
        </article>
        <aside className="flex flex-[1_1_300px] flex-col gap-5 lg:sticky lg:top-28">
          {heads.length > 0 && (
            <nav aria-label="On this page" className="rounded-[26px] bg-ink p-6 text-paper md:rounded-[28px] md:p-7">
              <div className="mb-3.5 font-display text-[20px] font-bold">On this page</div>
              {heads.map((h, k) => (
                <a key={h} href={`#s${k + 1}`} className="flex gap-3 border-t border-line py-3 text-[15.5px] leading-[1.4] text-paper no-underline">
                  <span className="font-bold text-lime">0{k + 1}</span>
                  {h}
                </a>
              ))}
            </nav>
          )}
          <div className="flex items-center gap-4 rounded-[26px] bg-lime p-5 md:rounded-[28px]">
            <Image src="/img/avatar.webp" alt="Mohit Walia" width={72} height={72} className="size-[72px] flex-none rounded-full object-cover" />
            <div>
              <b className="font-display text-[19px]">Mohit Walia</b>
              <div className="mt-0.5 text-[13.5px] text-ink/80">Full stack developer · Top Rated Plus on Upwork</div>
            </div>
          </div>
          <div className="rounded-[26px] bg-soft p-6 md:rounded-[28px] md:p-7">
            <div className="mb-3.5 font-display text-[23px] font-bold leading-[1.15]">Have a project like this?</div>
            <Btn href={UPWORK} tone="ink">Start your project</Btn>
          </div>
        </aside>
      </Section>
      <Section id="related" className="bg-ink text-paper">
        <SectionHead dark eyebrow="Keep reading" title="More from the blog" />
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-3 md:gap-5">
          {related.map((r, k) => (
            <PostCard key={r.slug} b={r} i={[1, 2, 3][k]} />
          ))}
        </ul>
      </Section>
    </InnerPage>
  );
}
