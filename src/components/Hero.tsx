import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-[#14B8A6]/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 pb-20 pt-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-28 lg:pt-24">
        {/* Left: copy */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-600">
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            Built for Cambridge Years 7–11
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Master Cambridge Maths{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-[#2563EB]">with AI</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Learn faster with step-by-step explanations, unlimited practice
            questions, and an AI tutor available 24/7.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-xl"
            >
              Start Learning
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              View Pricing
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#14B8A6]" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#14B8A6]" />
              Cancel anytime
            </div>
          </div>
        </div>

        {/* Right: Tailwind-built illustration */}
        <div className="relative z-10">
          <div className="relative mx-auto max-w-md">
            {/* Main card: worked example */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl shadow-slate-200">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                  AI
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    MathGenius Tutor
                  </p>
                  <p className="text-xs text-slate-400">Solving with you now</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  Solve for x: 2x + 6 = 18
                </div>
                <div className="space-y-2 rounded-xl bg-blue-50/60 px-4 py-3 text-sm text-slate-700">
                  <p>
                    <span className="font-semibold text-[#2563EB]">Step 1.</span>{" "}
                    Subtract 6 from both sides → 2x = 12
                  </p>
                  <p>
                    <span className="font-semibold text-[#2563EB]">Step 2.</span>{" "}
                    Divide both sides by 2 → x = 6
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Great work — mastery up 8% this week
                </div>
              </div>
            </div>

            {/* Floating badge: streak */}
            <div className="absolute -left-6 -top-6 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-slate-200 sm:block">
              <p className="text-2xl font-extrabold text-[#F59E0B]">24/7</p>
              <p className="text-xs font-medium text-slate-500">AI tutor online</p>
            </div>

            {/* Floating badge: progress */}
            <div className="absolute -bottom-8 -right-6 hidden w-44 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-200 sm:block">
              <p className="text-xs font-medium text-slate-500">Algebra mastery</p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-[#14B8A6]" />
              </div>
              <p className="mt-1.5 text-xs font-semibold text-slate-700">80% complete</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
