import type { Metadata } from "next";
import legal from "@/content/legal.json";
import { LegalPage } from "@/components/legal-page";

const d = legal.terms;

export const metadata: Metadata = { title: d.title, description: d.lead };

export default function Page() {
  return <LegalPage title={d.title} lead={d.lead} sections={d.sections} />;
}
