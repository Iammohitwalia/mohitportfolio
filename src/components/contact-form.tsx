"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/contact";
import { cx } from "@/components/ui";

const BUDGETS = ["Less than $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "$10,000+", "Let's Discuss"];
const SERVICES = ["Web Application", "SaaS Platform", "AI Integration", "Automation", "API Development", "Next.js Development", "WordPress", "Shopify", "Webflow", "Technical Consulting", "Other"];
const TIMELINES = ["Immediately", "Within 2 Weeks", "Within 1 Month", "Flexible"];

const field =
  "w-full rounded-2xl border-[1.5px] border-[#dee1d6] bg-paper px-[18px] py-4 text-[16px] font-medium text-ink outline-none transition-colors focus:border-ink";

function Field({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={cx("flex flex-col gap-2 text-[14px] font-semibold", wide ? "sm:col-span-2" : "")}>
      {label}
      {children}
    </label>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const lines: (string | false)[] = [
      "Hi Mohit, I found your portfolio and would like to talk about a project.",
      "",
      `Name: ${d.first} ${d.last}`.trim(),
      `Email: ${d.email}`,
      d.company && `Company: ${d.company}`,
      d.budget && `Budget: ${d.budget}`,
      d.service && `Service: ${d.service}`,
      d.timeline && `Timeline: ${d.timeline}`,
      "",
      d.message,
    ];
    const text = lines.filter((l): l is string => typeof l === "string").join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
      <Field label="First name"><input required name="first" autoComplete="given-name" placeholder="Jane" className={field} /></Field>
      <Field label="Last name"><input name="last" autoComplete="family-name" placeholder="Doe" className={field} /></Field>
      <Field label="Email address"><input required type="email" name="email" autoComplete="email" placeholder="you@company.com" className={field} /></Field>
      <Field label="Company"><input name="company" autoComplete="organization" placeholder="Company name" className={field} /></Field>
      <Field label="Project budget">
        <select name="budget" defaultValue="" className={field}>
          <option value="">Select a budget</option>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field label="Service required">
        <select name="service" defaultValue="" className={field}>
          <option value="">Select a service</option>
          {SERVICES.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field label="Project timeline">
        <select name="timeline" defaultValue="" className={field}>
          <option value="">Select a timeline</option>
          {TIMELINES.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <div className="hidden sm:block" />
      <Field label="Message" wide>
        <textarea required name="message" rows={5} placeholder="Tell me about the project" className={cx(field, "resize-none")} />
      </Field>
      <label className="flex items-start gap-3 text-[14.5px] text-body sm:col-span-2">
        <input required type="checkbox" name="consent" className="mt-0.5 size-[22px] flex-none accent-ink" />
        I agree to be contacted regarding my enquiry.
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-ink px-[26px] text-[15px] font-semibold text-paper hover:opacity-80 sm:w-auto">
          Submit
        </button>
        <p role="status" className="m-0 mt-4 text-[14.5px] leading-[1.5] text-body">
          {sent ? "WhatsApp opened in a new tab with your note filled in. Press send there to deliver it." : "Submit opens WhatsApp with your note filled in. Nothing is sent until you send it."}
        </p>
      </div>
    </form>
  );
}
