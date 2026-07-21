import { Bot, BookOpen, LineChart } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Bot,
      title: "AI Learning Companion",
      description:
        "Get instant explanations, guidance, and personalised learning support from Nova.",
    },
    {
      icon: BookOpen,
      title: "Cambridge Resources",
      description:
        "Access structured learning materials designed for Cambridge & IGCSE students.",
    },
    {
      icon: LineChart,
      title: "Track Your Progress",
      description:
        "Monitor your learning journey with progress tracking and personalised insights.",
    },
  ];

  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          Why Nova Insight?
        </p>

        <h2 className="mt-4 text-4xl font-bold text-slate-900">
          Everything You Need to Learn Smarter
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-slate-600">
          Nova Insight combines AI, structured learning, and progress tracking
          into one modern learning platform.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                <Icon className="h-7 w-7 text-blue-600" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-4 text-slate-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}