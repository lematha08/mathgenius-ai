import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#14B8A6]">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Three steps to your next A
          </h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* connecting line on desktop */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-slate-200 md:block" />

          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col items-start">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-bold text-[#2563EB] ring-4 ring-slate-50 [border:2px_solid_#2563EB]">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
