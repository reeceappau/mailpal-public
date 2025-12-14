import Link from "next/link";
import Image from "next/image";
import { Sparkles, Edit3, Send } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <main className="mx-auto max-w-5xl px-6 py-12 text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl shadow-lg">
            <Image
              src="/logo.jpeg"
              alt="MailPal Logo"
              width={96}
              height={96}
              className="rounded-2xl"
              priority
              unoptimized
            />
          </div>
        </div>

        <h1 className="mb-4 text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          MailPal
        </h1>
        <p className="mb-12 text-xl text-gray-600">
          Let AI help you craft perfect email replies in seconds with smart
          placeholders and natural language refinements
        </p>

        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl"
        >
          Get Started
          <svg
            className="h-5 w-5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-8 shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              AI-Generated Replies
            </h3>
            <p className="text-gray-600">
              Get contextual email responses powered by Claude AI that
              understand your email threads
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
              <Edit3 className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              Smart Placeholders
            </h3>
            <p className="text-gray-600">
              Click-to-edit placeholders for dates, names, and links make
              personalization effortless
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <Send className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              Natural Refinements
            </h3>
            <p className="text-gray-600">
              Refine responses with simple requests like &quot;make it more
              formal&quot; or &quot;add a meeting request&quot;
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
