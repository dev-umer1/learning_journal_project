# The Learning Journal

A beginner-friendly blog with practical notes on Next.js, JavaScript, and web development. The site includes a responsive landing page, an article list, and individual article pages, all with shared navigation and footer.

## Features

- Responsive homepage with a featured article and links to recent topics
- Article listing at `/blog`
- Individual articles at `/blog/[slug]`
- Static generation for the article slugs in the content data
- Shared site header and footer across routes
- Per-article page titles and descriptions

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript for the root layout and homepage
- Tailwind CSS 4
- Geist fonts via `next/font`


## Project structure

```text
src/
├── app/
│   ├── blog/
│   │   ├── [slug]/page.js  # Individual article pages
│   │   ├── layout.js       # Blog content layout
│   │   └── page.js         # Article listing
│   ├── globals.css         # Global styles and Tailwind import
│   ├── layout.tsx          # Root layout, metadata, shared header/footer
│   └── page.tsx            # Homepage
└── data/
    └── blogPosts.js        # Article content and slug lookup
```"# learning_journal_project" 
