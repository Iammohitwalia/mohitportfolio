import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { SITE_URL } from "@/lib/data";
import { RevealOnScroll, ScrollToTop, SmoothScroll } from "@/components/scroll-effects";

const DESCRIPTION =
  "Mohit Walia designs and builds web apps, AI solutions and automation systems that help businesses grow faster and work smarter. Top Rated Plus on Upwork.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Mohit Walia | Full Stack Developer", template: "%s | Mohit Walia" },
  description: DESCRIPTION,
  applicationName: "Mohit Walia",
  authors: [{ name: "Mohit Walia" }],
  keywords: ["full stack developer", "Next.js developer", "AI automation", "web development", "Upwork Top Rated Plus", "freelance developer"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Mohit Walia",
    title: "Mohit Walia | Full Stack Developer",
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mohit Walia, full stack developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Walia | Full Stack Developer",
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
