/** Every "let's talk" button opens WhatsApp with this note filled in. */
export const CHAT =
  "https://wa.me/917018629215?text=" +
  encodeURIComponent("Hi Mohit, I found your website and would like to discuss a project.");

export const INTRO =
  "I build AI products and automation with Claude and ChatGPT, backed by full stack engineering in Next.js, so your business works faster with less manual effort.";

export const CONTACT = {
  phone: "+91 70186 29215",
  phoneHref: "tel:+917018629215",
  email: "mohitwalii67@gmail.com",
  emailHref: "mailto:mohitwalii67@gmail.com",
};

export const SITE_URL = "https://ckip.vercel.app";

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: "Top Rated Plus", label: "on Upwork" },
  { value: "250+", label: "projects delivered" },
  { value: "100%", label: "job success" },
  { value: "5+ years", label: "experience" },
];

export type Project = {
  name: string;
  category: string;
  description: string;
  href: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Zentro",
    category: "E-Commerce",
    description:
      "Fashion store with collections, a cart, and product pages for athletic wear and streetwear.",
    href: "https://zentro-livid.vercel.app/",
    image: "/work/zentro.jpg",
  },
  {
    name: "Everleaf",
    category: "E-Commerce",
    description:
      "Dispensary storefront with an age gate, shop categories, daily deals, and featured products.",
    href: "https://everleaf-store.vercel.app/",
    image: "/work/everleaf.jpg",
  },
  {
    name: "Movieflix",
    category: "Streaming",
    description:
      "Movie app with a featured title, trending rows, and lists for now playing, top rated, and upcoming films.",
    href: "https://v0-movieflixx.vercel.app/",
    image: "/work/movieflix.jpg",
  },
];

export const SERVICES = [
  {
    name: "Claude & ChatGPT Solutions",
    description:
      "Assistants, document tools and workflow automation built on Claude and ChatGPT, with a review step you control.",
    tags: ["Claude", "ChatGPT", "Automation"],
  },
  {
    name: "Web Development",
    description:
      "Modern, scalable and high-performance web applications using Next.js, React and more.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    name: "Technical Consulting",
    description:
      "Get expert guidance on architecture, tech stack and scaling your product.",
    tags: ["Strategy", "Architecture", "Scaling"],
  },
  {
    name: "CMS & No-Code",
    description:
      "Webflow, WordPress, Shopify and custom CMS solutions for fast and flexible websites.",
    tags: ["Webflow", "WordPress", "Shopify"],
  },
  {
    name: "API Integration",
    description:
      "Third-party API integrations, payment systems, CRMs and custom solutions.",
    tags: ["Stripe", "Twilio", "Airtable"],
  },
  {
    name: "Cloud & DevOps",
    description:
      "Deployment, server setup, CI/CD and cloud infrastructure on Vercel, AWS and more.",
    tags: ["Vercel", "AWS", "DevOps"],
  },
  {
    name: "Database & Backend",
    description:
      "Node.js, Express.js, MongoDB, PostgreSQL and scalable backend systems.",
    tags: ["Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    name: "Maintenance & Support",
    description:
      "Ongoing support, feature updates and performance optimization to keep your product running smoothly.",
    tags: ["Monitoring", "Updates", "Support"],
  },
];

export const TECH = [
  "Claude",
  "ChatGPT",
  "OpenAI API",
  "Anthropic API",
  "Claude Code",
  "Automation",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Vercel",
  "Stripe",
  "PostgreSQL",
  "Supabase",
];

export const STEPS = [
  {
    name: "Discovery",
    text: "We pin down the outcome, the constraints, and what the first release has to do.",
  },
  {
    name: "Planning",
    text: "I turn that into a scope, a sequence, and the technical approach.",
  },
  {
    name: "Development",
    text: "I build in small slices you can review, on a stack that stays understandable.",
  },
  {
    name: "Launch",
    text: "I ship it, watch the first days, and leave you with a clear way to change it.",
  },
];

export const FEATURED_REVIEW = {
  quote:
    "I had the pleasure of working with Mohit on the development of my website, and the experience was great from start to finish. He was always responsive, attentive to every request, and quick to address any feedback or changes needed.",
  rating: "4.9",
  job: "Convert Figma Design to WooCommerce",
};

export const REVIEWS = [
  {
    quote: "Knowledgeable, on time, and pleasant to work with.",
    job: "Next.js, Node.js Developer",
    rating: "5.0",
  },
  {
    quote: "A must hire for your project!",
    job: "WordPress Website Development with ACH Payments",
    rating: "5.0",
  },
  {
    quote: "Strongly recommend.",
    job: "WordPress and Figma designer",
    rating: "5.0",
  },
];

export const PILLARS = [
  {
    title: "Claude and ChatGPT solutions",
    text: "Assistants, document tools, and AI features built on Claude and ChatGPT.",
  },
  {
    title: "Automation systems",
    text: "Support, sales, and back-office tasks taken off your team's plate.",
  },
  {
    title: "Web applications",
    text: "The Next.js and React product around the AI, built to last.",
  },
];

export const VERSIONS = [
  { id: "bento", label: "Bento", href: "/" },
  { id: "spotlight", label: "Spotlight", href: "/v1" },
  { id: "bigtype", label: "Big type", href: "/v3" },
] as const;

export type VersionId = (typeof VERSIONS)[number]["id"];

export const ALL_REVIEWS = [
  { quote: FEATURED_REVIEW.quote, job: FEATURED_REVIEW.job, rating: FEATURED_REVIEW.rating },
  ...REVIEWS,
];
