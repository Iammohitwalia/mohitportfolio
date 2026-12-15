import Link from "next/link";
import { Btn } from "@/components/ui";
import { InnerPage } from "@/components/inner";

export default function NotFound() {
  return (
    <InnerPage>
      <section className="bg-paper px-5 pb-16 pt-6 text-center text-ink md:px-[5%] md:pb-24">
        <div className="mx-auto max-w-[760px] rounded-[28px] bg-white p-8 md:rounded-[32px] md:p-16">
          <div className="font-display text-[clamp(80px,14vw,180px)] font-bold leading-[0.9] tracking-[-0.05em]">404</div>
          <h1 className="mb-3 mt-4 font-display text-[28px] md:text-[36px]">That page does not exist.</h1>
          <p className="mx-auto mb-7 max-w-[420px] text-[16.5px] leading-[1.6] text-body">It may have moved. Head back home or browse the services.</p>
          <div className="mx-auto flex max-w-[420px] flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <Btn href="/" tone="ink">Back home</Btn>
            <Btn href="/services" tone="outline-ink">Services</Btn>
          </div>
          <p className="sr-only"><Link href="/">Home</Link></p>
        </div>
      </section>
    </InnerPage>
  );
}
