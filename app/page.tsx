import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home — My Portfolio",
  description: "Welcome to my portfolio built with Next.js and Tailwind.",
};

export default function HomePage() {
  return (
    <section className="bg-white min-h-screen flex flex-col justify-center items-center text-center m-0 p-0">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to My WebSite
      </h1>

      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        This is the homepage of your Next.js Day2
        Let's explore Tailwind, routing, metadata, and more
      </p>

      <Link
        href="/about"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Learn More About Me
      </Link>
    </section>
  );
}
