import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mohit Walia | Full Stack Developer",
    short_name: "Mohit Walia",
    description: "Web apps, AI solutions and automation systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#111311",
    theme_color: "#111311",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
