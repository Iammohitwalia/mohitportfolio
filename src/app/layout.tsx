import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { SITE_URL } from "@/lib/data";
import { RevealOnScroll, ScrollToTop, SmoothScroll } from "@/components/scroll-effects";

const DESCRIPTION =
  "Mohit Walia builds AI products and automation with Claude and ChatGPT, plus the Next.js web apps around them. Top Rated Plus on Upwork.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Mohit Walia | Claude & ChatGPT Developer", template: "%s | Mohit Walia" },
  description: DESCRIPTION,
  applicationName: "Mohit Walia",
  authors: [{ name: "Mohit Walia" }],
  keywords: ["Claude developer", "ChatGPT developer", "AI automation", "AI developer", "Next.js developer", "full stack developer", "Upwork Top Rated Plus", "freelance developer"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Mohit Walia",
    title: "Mohit Walia | Claude & ChatGPT Developer",
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mohit Walia, Claude and ChatGPT developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Walia | Claude & ChatGPT Developer",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#111311",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll />
        <ScrollToTop />
        <RevealOnScroll />
        {children}
      </body>
    </html>
  );
}
