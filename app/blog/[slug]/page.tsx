import Image from "next/image";


const blogs = [
  {
    slug: "nextjs-basics",
    title: "Getting Started with Next.js",
    excerpt: "Learn how to build your first Next.js app step by step.",
    content:
      "Next.js is a powerful React framework that enables hybrid rendering, static generation, and server-side rendering. In this guide, you’ll learn how to get started building your first app easily using the App Router and file-based routing.",
    image: "/images/nextjs.jpg",
  },
  {
    slug: "tailwind-tips",
    title: "10 Tailwind CSS Tips for Beginners",
    excerpt: "Speed up your styling with these practical Tailwind tips.",
    content:
      "Tailwind CSS helps you write styles faster using utility classes. Here are 10 beginner-friendly tips that can make your design workflow smoother and cleaner.",
    image: "/images/tailwind.jpg",
  },
  {
    slug: "ssg-vs-ssr",
    title: "SSG vs SSR: What’s the Difference?",
    excerpt: "Understand when to use static generation or server-side rendering.",
    content:
      "SSG (Static Site Generation) pre-builds pages at build time, while SSR (Server-Side Rendering) generates them on each request. Learn the pros and cons of each approach.",
    image: "/images/ssg-ssr.jpg",
  },
];


export async function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}


export default async function BlogDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; 
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="text-center text-red-600 mt-20 text-xl font-semibold">
        Post not found
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">{post.title}</h1>

      <Image
        src={post.image}
        alt={post.title}
        width={800}
        height={400}
        className="rounded-xl mb-6 w-full object-cover shadow"
      />

      <p className="text-gray-700 text-lg leading-relaxed">{post.content}</p>
    </article>
  );
}
