import services from "@/content/services.json";
import posts from "@/content/posts.json";

export type Service = (typeof services)[number];
export type Post = (typeof posts)[number];

export const SERVICE_LIST: Service[] = services;
export const POSTS: Post[] = posts;

export const getService = (slug: string) => SERVICE_LIST.find((s) => s.slug === slug);
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const FAQ_GROUPS: Record<string, { q: string; a: string }[]> = {
  "Getting started": [
    { q: "What kinds of projects do you take on?", a: "AI assistants and automation on Claude and ChatGPT, plus websites, online stores, and web apps. That includes new builds, rebuilds, and the backend, payments, and deployment behind them." },
    { q: "How do we get started?", a: "Send a message on WhatsApp with what you want to build. I reply there, and we can book a short intro call if the project is a fit." },
    { q: "What happens on the first call?", a: "It is about 30 minutes. We cover the product, the timeline, and what the first version needs to do. You leave with a clear next step." },
    { q: "How soon do you reply?", a: "I reply on WhatsApp or email, usually within 24 hours. If the project is a fit, the next step is a short call." },
  ],
  "Working together": [
    { q: "Do you work with clients outside India?", a: "Yes. Most of the work is remote. Calls are scheduled in India Standard Time, and I overlap with US and UK hours when needed." },
    { q: "Do you work with startups?", a: "Yes. Most of the work is with founders and small teams who need a first release, or a senior person alongside an existing product." },
    { q: "Can you work with existing projects?", a: "Yes. I read the current system first and change the part you hired me for, rather than rewriting it for its own sake." },
    { q: "Can you sign an NDA?", a: "Yes. Send it before we talk through anything confidential, and I will review and sign it." },
  ],
  "Technology and builds": [
    { q: "Do you work with Claude and ChatGPT?", a: "Yes, they are my main focus. I build assistants, document tools, and automation on Claude and ChatGPT, and I choose between them per task. Next.js and Node.js carry the product around them." },
    { q: "What technologies do you work with?", a: "Claude, ChatGPT, and the Anthropic and OpenAI APIs first, then Next.js, React, TypeScript, and Node.js for the product. WordPress, Shopify, and Webflow when those are the right tool." },
    { q: "Is my data safe with AI tools?", a: "I send a model only the data a feature needs, and we check the provider's data terms before launch. Sensitive fields can be removed or masked first, and every feature gets logs and a human review step where it matters." },
    { q: "Do you rebuild existing sites?", a: "Yes. We keep what is working, replace what is slowing you down, and move content across with a plan instead of a surprise." },
    { q: "Can my team edit the content?", a: "Yes. The editing path is part of the build, whether that is a CMS, a simple admin, or files your team already understands." },
  ],
};
const f = (g: string, i: number) => FAQ_GROUPS[g][i];
export const FAQ_ABOUT = [f("Getting started", 0), f("Getting started", 1), f("Working together", 0), f("Getting started", 2)];
export const FAQ_SERVICES = [f("Getting started", 1), f("Working together", 0), f("Working together", 2), f("Getting started", 2)];
export const FAQ_CONTACT = [f("Getting started", 3), f("Technology and builds", 0), f("Working together", 2), f("Working together", 1), f("Working together", 3)];
