import Link from "next/link";

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white">
      <h1 className="text-4xl font-bold mb-6">About Page</h1>
      <p className="text-lg text-gray-700 mb-6">
        Ye simple Next.js 15 project ka About page hai.
      </p>
      <Link href="/" className="text-blue-600 underline">
        Back to Home
      </Link>
    </main>
  );
}
