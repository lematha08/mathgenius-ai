import { Brain, BookOpenCheck, Trophy } from "lucide-react";

const steps = [
  {
    icon: Brain,
    title: "Ask Nova AI",
    description:
      "Ask questions, get explanations, and receive personalised guidance instantly.",
  },
  {
    icon: BookOpenCheck,
    title: "Learn & Practice",
    description:
      "Complete lessons, quizzes, and revision activities tailored to your progress.",
  },
  {
    icon: Trophy,
    title: "Track & Achieve",
    description:
      "Earn achievements, monitor your progress, and stay motivated every day.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            How It Works
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Learning Made Simple
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-600">
            Three simple steps to make learning more engaging with Nova Insight.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>

                <p className="mt-6 text-sm font-semibold text-blue-600">
                  Step {index + 1}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}