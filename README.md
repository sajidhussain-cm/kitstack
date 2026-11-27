# RenderWire

Independent, hands-on reviews of AI tools for video creators and freelancers.
Built with Next.js (App Router) and plain CSS. The design implements the
owner-selected "RenderWire" portal layout: navy header with gold accent,
Trending Now ticker, full-bleed photo hero, most-read tall cards, dense
latest grid with a Latest Updates rail.

## Run it

```bash
npm install
npm run dev     # local dev
npm run build   # production build
npm run start   # serve the production build
```

## Adding a post

Drop one Markdown file into `content/posts/` with frontmatter:

```
---
title: "..."
slug: "url-slug"
category: "reviews" | "comparisons" | "tutorials" | "free-tools"
categoryLabel: "Review"
chip: "rev" | "cmp" | "tut" | "free" | "alt" | "gold"
excerpt: "..."
author: "Maya Chen"
authorRole: "Senior Editor"
initials: "MC"
avatarColor: "#b97a1d"
date: "2026-11-27"
displayDate: "Nov 27, 2026"
readTime: "14 min read"
image: "/img/hero-studio.jpg"
imageAlt: "..."
score: "9.2"        (optional — renders the verdict box)
verdict: "..."      (optional)
affiliate: true     (shows the affiliate disclosure note)
featured: true      (optional — home hero; only one post)
tall: 1             (optional — position in "Most-read guides" row)
---
```

Body Markdown supports `##`/`###` headings, paragraphs, `-` and `1.` lists,
`**bold**`, links, `>` quotes and pipe tables. Photos live in `public/img/`.

## Structure

- `app/` — home, `/category/[slug]`, `/posts/[slug]`, about, contact,
  privacy-policy, affiliate-disclosure, sitemap, robots
- `components/` — Header (with ticker), Footer, cards, newsletter, contact form
- `lib/posts.js` — post loading + Markdown rendering (server only)
- `lib/site.js` — site constants shared with client components
- `verification/` — screenshots of the verified local build

## Left for the deploy step

- Create the GitHub repo and Vercel project, then push (commits are authored
  as the site owner, as Vercel requires).
- Point `SITE_URL` in `lib/site.js` at the real domain once it is connected
  (currently `https://www.renderwire.com` as the canonical placeholder).
- Connect the newsletter and contact forms to a real inbox/provider — both
  currently confirm in-page only.
- Add analytics / AdSense once the domain and content are live.
