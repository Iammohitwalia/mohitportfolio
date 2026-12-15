import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohit Walia | Full Stack Developer",
  description:
    "Mohit Walia designs and builds web apps, AI solutions and automation systems that help businesses grow faster and work smarter. Top Rated Plus on Upwork.",
  openGraph: {
    title: "Mohit Walia | Full Stack Developer",
    description:
      "Web apps, AI solutions and automation systems for startups and businesses worldwide.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111311",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
