import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — My Portfolio",
  description: "Learn more about me and my work.",
};

export default function AboutPage() {
  return (
    <section className="bg-white min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">About Me</h1>
      <p className="text-gray-600 max-w-2xl">
        Hello! I'm Amal Froent End Developer And Cross PlatForm 
      </p>
    </section>
  );
}
