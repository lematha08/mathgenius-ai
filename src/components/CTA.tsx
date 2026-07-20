import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#2563EB] px-8 py-16 text-center sm:px-16">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to make Maths click?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-blue-100">
          Join thousands of Cambridge students learning faster with a step-by-step
          AI tutor available whenever they need it.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#pricing"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-amber-500 hover:shadow-xl"
          >
            Start Learning
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
