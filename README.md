<p align="center">
  <img src="public/og.png" alt="Mohit Walia, full stack developer" width="100%" />
</p>

<h1 align="center">Mohit Walia: Portfolio</h1>

<p align="center">
  A fast, responsive developer portfolio built with <b>Next.js</b>, <b>React</b> and <b>Tailwind CSS</b>.<br />
  Live at <a href="https://ckip.vercel.app/">ckip.vercel.app</a>
</p>

---

## Overview

This is the portfolio of **Mohit Walia**, a full stack developer and Upwork Top Rated Plus freelancer (250+ projects, 100% job success) who designs and builds web apps, AI solutions and automation systems.

The site is built around an **Ink and Lime** brand: near-black and paper surfaces with a lime accent, Space Grotesk headings and Inter body text. It ships **three homepage designs** from one codebase, plus a full set of inner pages.

| Route | What it is |
| --- | --- |
| `/` | **Bento**: the main homepage (light and dark zig-zag bento layout) |
| `/v1` | **Spotlight**: dark hero with a lime arch portrait |
| `/v3` | **Big type**: oversized typography, full-width project tiles |
| `/about` | About, story, journey, values, tech stack |
| `/services` | Filterable and searchable list of 10 services |
| `/services/[slug]` | One page per service (overview, problem, solution, process, deliverables, FAQ) |
| `/blog`, `/blog/[slug]` | 29 posts with category filter, table of contents and related posts |
| `/faq` | Grouped questions and answers |
| `/contact` | Contact details and a project enquiry form |
| `/privacy`, `/terms` | Legal pages |

Switch between the three homepage designs with the **Design** links next to the copyright line in the footer.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/home-bento.jpg" alt="Bento homepage" /><br /><sub><b>Bento</b> (<code>/</code>)</sub></td>
    <td width="50%"><img src="docs/home-spotlight.jpg" alt="Spotlight homepage" /><br /><sub><b>Spotlight</b> (<code>/v1</code>)</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/home-bigtype.jpg" alt="Big type homepage" /><br /><sub><b>Big type</b> (<code>/v3</code>)</sub></td>
    <td width="50%"><img src="docs/about.jpg" alt="About page" /><br /><sub><b>About</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/services.jpg" alt="Services page" /><br /><sub><b>Services</b></sub></td>
    <td width="50%"><img src="docs/blog-post.jpg" alt="Blog post" /><br /><sub><b>Blog post</b></sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/mobile-home.jpg" alt="Mobile homepage" width="260" />
  &nbsp;&nbsp;
  <img src="docs/mobile-service.jpg" alt="Mobile service page" width="260" />
</p>

## Features

- Three homepage designs sharing one data layer
- Fully responsive: desktop, tablet and mobile, with a mobile menu
- Motion: sticky header that blurs on scroll, Lenis smooth scrolling, scroll-reveal on every section, running tech marquees, typing headlines on the homepages, and a swipeable testimonial slider. All of it switches off when the visitor prefers reduced motion
- Static generation for every page, including 10 service pages and 29 blog posts
- Services list with category filter and search; blog with category filter
- Contact form that opens WhatsApp with the enquiry filled in. Nothing is stored on the site. Phone and email are listed on the Contact page and in the footer
- SEO: metadata, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`
- App icons: favicon, SVG icon, Apple touch icon, and a web app manifest
- No tracking cookies and no analytics

## Tech stack

- [Next.js 16](https://nextjs.org/docs) (App Router, static generation)
- React 19 and TypeScript
- Tailwind CSS 4
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling; the reveal, marquee, typing and slider effects are small in-repo components (`src/components/scroll-effects.tsx`, `marquee.tsx`, `typing.tsx`, `slider.tsx`)
- Fonts through `@fontsource-variable` (Space Grotesk, Inter), self-hosted
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
src/
  app/               Routes (pages, metadata, sitemap, robots, manifest, icons)
  components/        Shared UI: header, footer, buttons, inner-page building blocks
  versions/          The three homepage designs (bento, spotlight, bigtype)
  content/           Services, blog posts and legal copy as JSON
  lib/               Site data (nav, projects, stats), content helpers, contact config
public/
  me.webp            Portrait cutout used in hero cards
  img/               Photos for inner pages
  og.png             Social sharing image
  work/              Project screenshots
docs/                Screenshots used in this README
scripts/
  build-content.py   Rebuilds src/content/*.json from the exported site copy
```

## Editing content

- **Homepage copy, projects, stats, nav:** `src/lib/data.ts`
- **Services and blog posts:** `src/content/services.json` and `src/content/posts.json`
- **FAQ answers:** `src/lib/content.ts`
- **Privacy and terms:** `src/content/legal.json`
- **WhatsApp chat link, phone and email:** `CHAT` and `CONTACT` in `src/lib/data.ts`

## Deployment

Pushing to `main` deploys to Vercel. The production URL is set in `SITE_URL` (`src/lib/data.ts`) and is used for canonical links, the sitemap and social cards.

## Licence

The code and content in this repository belong to Mohit Walia. Please do not copy the site and present it as your own.
