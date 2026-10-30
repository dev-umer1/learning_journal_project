import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params } = {}) {
  const { slug } = (await params) ?? {};
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article not found | The Learning Journal" };
  }

  return {
    title: `${post.title} | The Learning Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params } = {}) {
  const { slug } = (await params) ?? {};
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950"
      >
        <span aria-hidden="true">←</span> All articles
      </Link>

      <header className="mt-10 border-b border-stone-200 pb-8">
        <p className="text-sm font-semibold text-teal-700">{post.category}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-stone-600">{post.excerpt}</p>
      </header>

      <div className="mt-8 space-y-9">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-8 text-stone-700">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.items && (
              <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-stone-700 marker:text-teal-700">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="mt-12 border-t border-stone-200 pt-6">
        <Link
          href="/blog"
          className="font-semibold text-teal-800 hover:text-teal-950"
        >
          ← Back to all articles
        </Link>
      </div>
    </article>
  );
}
