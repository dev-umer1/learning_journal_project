import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Learning Journal | Practical lessons for the web",
  description:
    "Clear, practical notes on Next.js, JavaScript, and web development for curious minds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#faf9f6] text-stone-900">
        <header className="border-b border-stone-200/80">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8"
          >
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="The Learning Journal home"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-teal-900 text-lg font-semibold text-white">
                L
              </span>
              <span className="text-sm font-bold tracking-[0.16em] text-stone-900">
                THE LEARNING JOURNAL
              </span>
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link
                href="/blog"
                className="text-stone-600 transition hover:text-teal-800"
              >
                Articles
              </Link>
              <Link
                href="/blog"
                className="rounded-full bg-teal-900 px-4 py-2.5 text-white transition hover:bg-teal-800"
              >
                Start reading <span aria-hidden="true">→</span>
              </Link>
            </div>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="font-semibold tracking-[0.12em] text-stone-700">
              THE LEARNING JOURNAL
            </span>
            <span>A simple blog about building for the web.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
