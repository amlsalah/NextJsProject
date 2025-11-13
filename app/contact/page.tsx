import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — My Portfolio",
  description: "Get in touch with me.",
};

export default function ContactPage() {
  return (
    <section className="bg-white min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Me</h1>
      <p className="text-gray-600 mb-8">
      Fill out the form below or reach me via email.
      </p>

      <form className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 rounded-lg px-4 py-2 text-black 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 
                     placeholder:text-black placeholder:opacity-70"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 rounded-lg px-4 py-2 text-black 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 
                     placeholder:text-black placeholder:opacity-70"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="border border-gray-300 rounded-lg px-4 py-2 text-black 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 
                     placeholder:text-black placeholder:opacity-70"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
