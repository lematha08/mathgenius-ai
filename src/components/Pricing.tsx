import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/data";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#2563EB]">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simple plans for every learner
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start for free. Upgrade whenever you're ready to go unlimited.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? "border-[#2563EB] bg-white shadow-xl shadow-blue-100 lg:-translate-y-4"
                  : "border-slate-100 bg-white shadow-sm"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#F59E0B] px-4 py-1 text-xs font-bold text-white shadow-sm">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-lg font-semibold text-slate-900">
                {tier.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{tier.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold text-slate-900">
                  {tier.price}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  {tier.period}
                </span>
              </div>

              <ul className="mt-8 flex-1 space-y-3.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-[#2563EB] text-white hover:bg-blue-700"
                    : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
