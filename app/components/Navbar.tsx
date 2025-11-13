import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white text-blue-700 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        <Link href="/" className="text-xl font-bold hover:text-blue-900">
          My Portfolio
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-blue-900 transition">Home</Link>
          <Link href="/about" className="hover:text-blue-900 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-900 transition">Contact</Link>
          <Link href="/blog" className="hover:text-blue-900 transition">Blog</Link>
          <Link href="/weather" className="hover:text-blue-900 transition">Weather</Link>
        </div>
      </div>
    </nav>
  );
}
