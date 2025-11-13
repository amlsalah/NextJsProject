import Link from "next/link";
import Image from "next/image";

const blogs = [
  {
    slug: "nextjs-basics",
    title: "Getting Started with Next.js",
    excerpt: "Learn how to build your first Next.js app step by step.",
    image: "/images/nextjs.jpg",
  },
  {
    slug: "tailwind-tips",
    title: "10 Tailwind CSS Tips for Beginners",
    excerpt: "Speed up your styling with these practical Tailwind tips.",
    image: "/images/tailwind.jpg",
  },
  {
    slug: "ssg-vs-ssr",
    title: "SSG vs SSR: What’s the Difference?",
    excerpt: "Understand when to use static generation or server-side rendering.",
    image: "/images/ssg-ssr.jpg",
  },
];

export default function BlogPage() {
  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">
        Blog Articles
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {blogs.map((post) => (
          <div
            key={post.slug}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={200}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>

          
              <Link
                href={`/blog/${post.slug}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
