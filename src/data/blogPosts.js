export const blogPosts = [
  {
    slug: "nextjs-basics",
    title: "Next.js Basics: Your First App Router Pages",
    category: "Next.js",
    excerpt:
      "Learn how the App Router organizes pages, layouts, and navigation in a modern Next.js application.",
    sections: [
      {
        heading: "What is Next.js?",
        paragraphs: [
          "Next.js is a React framework for building websites and web applications. It adds routing, server rendering, and other useful features around React so you can focus on building your product.",
          "With the App Router, folders inside the app directory define URL segments. A page.js file makes that route visible to visitors.",
        ],
      },
      {
        heading: "Pages and layouts",
        paragraphs: [
          "A page is the UI for one route. A layout is shared UI that stays in place while visitors move between routes, such as a site header or navigation.",
          "For example, app/blog/page.js renders /blog, while app/blog/[slug]/page.js can render a different article for each slug.",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "Build one page at a time, keep reusable content in a clear data source, and use links to help visitors move around. As your application grows, you can add loading states, error handling, and data fetching where they are needed.",
        ],
      },
    ],
  },
  {
    slug: "javascript-fundamentals",
    title: "JavaScript Fundamentals for the Browser",
    category: "JavaScript",
    excerpt:
      "Get comfortable with the building blocks behind interactive websites: values, functions, arrays, and objects.",
    sections: [
      {
        heading: "Work with values",
        paragraphs: [
          "JavaScript programs work with values such as strings, numbers, booleans, and arrays. Use const for values that will not be reassigned, and let when a variable needs a new value later.",
        ],
        items: [
          "A string can hold text, such as a page title.",
          "A number can represent a count or price.",
          "A boolean represents a true-or-false choice.",
        ],
      },
      {
        heading: "Use functions to describe actions",
        paragraphs: [
          "Functions package work under a name. They can accept inputs, called parameters, and return a result that another part of your program can use.",
          "Small functions are easier to understand, test, and reuse than one long block of code.",
        ],
      },
      {
        heading: "Organize related data",
        paragraphs: [
          "Arrays hold ordered lists, while objects group related properties. A list of blog posts, for example, can be an array of objects where each object has a title, slug, and excerpt.",
        ],
      },
    ],
  },
  {
    slug: "web-development",
    title: "How the Web Comes Together",
    category: "Web Development",
    excerpt:
      "A beginner-friendly overview of how browsers, websites, and servers work together to deliver a page.",
    sections: [
      {
        heading: "The browser requests a page",
        paragraphs: [
          "When you visit a website, your browser sends a request for a URL. A server receives that request and responds with the resources needed to display the page.",
        ],
      },
      {
        heading: "Three familiar building blocks",
        paragraphs: [
          "HTML describes the structure and meaning of page content. CSS controls how that content looks. JavaScript adds behavior, such as responding to a button click.",
          "Frameworks like Next.js help developers organize these pieces and build complete applications with reusable components and routing.",
        ],
      },
      {
        heading: "Build for people",
        paragraphs: [
          "A useful website is more than code that runs. Clear writing, readable contrast, responsive layouts, and accessible interactions all help people use it across different devices and abilities.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
