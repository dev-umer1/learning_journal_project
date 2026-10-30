import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";

export const metadata = {
  title: "The Learning Journal",
  description: "Beginner-friendly notes on Next.js, JavaScript, and web development.",
};

export default function BlogPage() {
  return (
    <div>
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-teal-700 uppercase">
          The blog
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          Learn something new.
        </h1>
        <p className="mt-4 text-lg leading-8 text-stone-600">
          Clear, practical introductions to the tools and ideas behind the web.
        </p>
      </div>

      <section aria-label="Blog posts" className="grid gap-5 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-8"
          >
            <p className="text-sm font-semibold text-teal-700">{post.category}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950">
              <Link
                href={`/blog/${post.slug}`}
                className="rounded-sm outline-none hover:text-teal-800 focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 leading-7 text-stone-600">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-teal-800 hover:text-teal-950"
            >
              Read article <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
