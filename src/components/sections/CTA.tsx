import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-16">
      <div className="mx-auto max-w-5xl px-6 text-center text-white">
        <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
          🚀 Join the Future of Learning
        </span>

        <h2 className="mt-8 text-4xl font-bold leading-tight md:text-5xl">
          Learn Smarter with Nova Insight
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
          Empowering Cambridge students with AI-powered learning, personalised
          guidance, and progress tracking—helping every learner build confidence
          and achieve their full potential.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex items-center rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:scale-105 hover:bg-slate-100"
          >
            Start Learning Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>

          <Link
            href="#subjects"
            className="rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white/10"
          >
            Explore Subjects
          </Link>
        </div>

        <p className="mt-8 text-sm text-blue-100">
          No credit card required • Learn anywhere • Built for Cambridge
          students
        </p>
      </div>
    </section>
  );
}