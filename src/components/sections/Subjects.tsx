import {
  Calculator,
  FlaskConical,
  Languages,
  Briefcase,
  Monitor,
  Rocket,
} from "lucide-react";

const academies = [
  {
    icon: Calculator,
    title: "Nova Maths",
    status: "Available Now",
    comingSoon: false,
    courses: [
      "Cambridge Lower Secondary",
      "IGCSE Mathematics",
      "Additional Mathematics",
    ],
  },
  {
    icon: FlaskConical,
    title: "Nova Science",
    status: "Available Now",
    comingSoon: false,
    courses: [
      "Lower Secondary Science",
      "Combined Science",
      "Co-ordinated Sciences",
      "Biology",
      "Chemistry",
      "Physics",
    ],
  },
  {
    icon: Languages,
    title: "Nova Languages",
    status: "Coming Soon",
    comingSoon: true,
    courses: [
      "English ESL",
      "English EFL",
      "Malay First Language",
      "Malay Foreign Language",
    ],
  },
  {
    icon: Briefcase,
    title: "Nova Business",
    status: "Coming Soon",
    comingSoon: true,
    courses: [
      "Business Studies",
      "Accounting",
      "Economics",
    ],
  },
  {
    icon: Monitor,
    title: "Nova ICT",
    status: "Coming Soon",
    comingSoon: true,
    courses: [
      "IGCSE ICT",
      "Computer Science",
    ],
  },
  {
    icon: Rocket,
    title: "Nova Future",
    status: "Coming Soon",
    comingSoon: true,
    courses: [
      "AI Skills",
      "Career Readiness",
      "Study Skills",
      "Future Courses",
    ],
  },
];

export default function Subjects() {
  return (
    <section id="subjects" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Nova Learning Ecosystem
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            One Platform. Six Learning Academies.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-600">
            Start learning today with Nova Maths and Nova Science.
            More academies are already in development and will be released soon.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {academies.map((academy) => {
            const Icon = academy.icon;

            return (
              <div
                key={academy.title}
                className={`rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  academy.comingSoon
                    ? "border-slate-200 bg-slate-50"
                    : "border-blue-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      academy.comingSoon
                        ? "bg-slate-200 text-slate-600"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {academy.status}
                  </span>

                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {academy.title}
                </h3>

                <ul className="mt-6 space-y-3 text-slate-600">
                  {academy.courses.map((course) => (
                    <li key={course}>• {course}</li>
                  ))}
                </ul>

                <button
                  disabled={academy.comingSoon}
                  className={`mt-8 w-full rounded-full py-3 font-semibold transition ${
                    academy.comingSoon
                      ? "cursor-not-allowed bg-slate-300 text-slate-600"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {academy.comingSoon ? "Coming Soon" : "Explore"}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}