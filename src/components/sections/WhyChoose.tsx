import {
  Brain,
  GraduationCap,
  BarChart3,
  Globe,
 ShieldCheck,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: GraduationCap,
    title: "Built by an Educator",
    description:
      "Designed from real classroom experience to solve genuine learning challenges.",
  },
  {
    icon: Brain,
    title: "AI That Teaches",
    description:
      "Guides students step by step instead of simply giving answers.",
  },
  {
    icon: BarChart3,
    title: "Track Every Milestone",
    description:
      "Students, parents and teachers can monitor learning progress with confidence.",
  },
  {
    icon: Globe,
    title: "Cambridge Aligned",
    description:
      "Developed to support Cambridge Lower Secondary and IGCSE learners.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    description:
      "A focused educational platform built for students and schools.",
  },
  {
    icon: Sparkles,
    title: "Always Growing",
    description:
      "Starting with Maths and Science, with more learning academies coming soon.",
  },
];

export default function WhyChoose() {
  return (
    <section id="why-nova" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Why Nova Insight
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Built for Better Learning
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-600">
            Every feature is designed with one purpose:
            helping students understand, grow and succeed with confidence.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}