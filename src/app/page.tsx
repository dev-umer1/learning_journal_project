import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";

const topics = [...new Set(blogPosts.map((post) => post.category))];

export default function Home() {
  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-full overflow-hidden bg-[#faf9f6] text-stone-900">
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-900/10 bg-white px-3.5 py-2 text-xs font-semibold tracking-wide text-teal-900">
              <span className="size-2 rounded-full bg-teal-600" />
              A FIELD GUIDE FOR THE CURIOUS
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-stone-950 sm:text-6xl lg:text-7xl">
              Make sense of
              <br />
              the web, <span className="font-serif font-normal italic text-teal-800">one idea</span>
              <br />
              at a time.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600">
              Clear, practical notes on web development—made for beginners,
              builders, and anyone who likes knowing how things work.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 rounded-full bg-teal-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Explore the articles <span aria-hidden="true">↗</span>
              </Link>
              <span className="text-sm text-stone-500">
                Thoughtful reads. No jargon.
              </span>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-stone-200 pt-6">
              <span className="mr-1 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                Explore topics
              </span>
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group relative min-h-[410px] overflow-hidden rounded-[2rem] bg-[#123e38] p-8 text-white shadow-xl shadow-teal-950/10 transition hover:-translate-y-1 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 size-80 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-12 size-56 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -left-20 size-72 rounded-full bg-teal-700/30"
            />
            <div className="relative flex h-full min-h-[346px] flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-teal-50">
                  FEATURED NOTE
                </span>
                <span className="font-mono text-sm text-white/60">NO. 01</span>
              </div>
              <div className="py-12">
                <p className="mb-4 text-sm font-medium text-teal-200">
                  {featuredPost.category} <span className="px-1.5">/</span> A good place to begin
                </p>
                <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-teal-50/75">
                  {featuredPost.excerpt}
                </p>
              </div>
              <span className="flex items-center justify-between border-t border-white/15 pt-5 text-sm font-semibold">
                Read the introduction
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full border border-white/25 transition group-hover:bg-white group-hover:text-teal-900"
                >
                  ↗
                </span>
              </span>
            </div>
          </Link>
        </section>

        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-teal-800">
                  The reading list
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                  A little knowledge goes a long way.
                </h2>
              </div>
              <Link
                href="/blog"
                className="pb-1 text-sm font-semibold text-teal-900 transition hover:text-teal-700"
              >
                All articles <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {blogPosts.slice(0, 3).map((post, index) => (
                <article
                  key={post.slug}
                  className="group flex min-h-64 flex-col rounded-2xl border border-stone-200 bg-[#faf9f6] p-6 transition hover:-translate-y-1 hover:border-teal-900/20 hover:shadow-lg hover:shadow-stone-900/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">
                      {post.category}
                    </span>
                    <span className="font-mono text-xs text-stone-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold leading-snug tracking-tight text-stone-900">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="rounded-sm outline-none transition group-hover:text-teal-800 focus-visible:ring-2 focus-visible:ring-teal-700"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-teal-900"
                  >
                    Read article <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center sm:px-8 sm:py-16">
          <div>
            <p className="text-sm text-stone-500">Curiosity looks good on you.</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-stone-950">
              Find your next “aha” moment.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-teal-800 hover:text-teal-900"
          >
            Browse all topics <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
