import Link from "next/link";
import { CONTACT, INTRO, NAV, UPWORK, VERSIONS, type VersionId } from "@/lib/data";
import { Btn, Logo, cx } from "@/components/ui";

export function SiteFooter({
  current,
  tone,
}: {
  current: VersionId;
  tone: "ink" | "deep";
}) {
  return (
    <footer
      className={cx(
        "px-5 pb-8 pt-12 text-paper md:px-[5%] md:pt-16",
        tone === "ink" ? "bg-ink" : "bg-deep",
      )}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap justify-between gap-10 border-b border-line pb-10">
          <div className="flex flex-[1_1_320px] flex-col gap-4">
            <Logo />
            <p className="m-0 max-w-[380px] text-[15px] leading-[1.6] text-mute">{INTRO}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-3 md:flex md:flex-col md:gap-0">
            <span className="col-span-2 mb-2 text-[13px] text-mute">Explore</span>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="flex min-h-[44px] items-center text-[16px] no-underline hover:opacity-75 md:min-h-0 md:py-1.5 md:text-[15px]">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col">
            <span className="mb-2 text-[13px] text-mute">Contact</span>
            <a href={CONTACT.phoneHref} className="flex min-h-[44px] items-center text-[16px] no-underline hover:opacity-75 md:min-h-0 md:py-1.5 md:text-[15px]">{CONTACT.phone}</a>
            <a href={CONTACT.emailHref} className="flex min-h-[44px] items-center break-all text-[16px] no-underline hover:opacity-75 md:min-h-0 md:py-1.5 md:text-[15px]">{CONTACT.email}</a>
          </div>
          <div className="flex w-full flex-[1_1_260px] flex-col items-start gap-3.5 md:max-w-[340px]">
            <span className="font-display text-[24px] font-bold leading-[1.15] md:text-[22px]">
              Tell me what you want to build.
            </span>
            <Btn href={UPWORK} tone="lime">
              Let&rsquo;s talk
            </Btn>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 pt-6 text-[12.5px] leading-[1.6] text-mute md:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 Mohit Walia. All rights reserved.</span>
            <nav aria-label="Design versions" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-mute">Design:</span>
              {VERSIONS.map((v) =>
                v.id === current ? (
                  <span key={v.id} aria-current="page" className="font-semibold text-lime">
                    {v.label}
                  </span>
                ) : (
                  <Link key={v.id} href={v.href} className="text-paper no-underline underline-offset-4 hover:underline">
                    {v.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <span className="flex flex-wrap gap-x-3">
            <Link href="/privacy" className="text-mute underline-offset-4 hover:underline">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="text-mute underline-offset-4 hover:underline">Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
