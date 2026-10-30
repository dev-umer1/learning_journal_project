import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="mx-auto max-w-xl py-12 text-center">
      <p className="text-sm font-semibold tracking-[0.16em] text-teal-700 uppercase">
        404 — Article not found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950">
        This page isn’t in the journal.
      </h1>
      <p className="mt-4 leading-7 text-stone-600">
        The article may have moved, or the address may be incorrect.
      </p>
      <Link
        href="/blog"
        className="mt-8 inline-flex rounded-full bg-teal-800 px-5 py-3 font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
      >
        Browse all articles
      </Link>
    </div>
  );
}
