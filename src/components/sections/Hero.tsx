export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl items-center gap-16 px-6 py-16">

      {/* Left Side */}
      <div className="flex-1 space-y-8">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          AI-Powered Learning Platform
        </p>

        <h1 className="text-6xl font-extrabold leading-tight">
          Learn Smarter.
          <br />
          Lead Further.
          <br />
          <span className="text-blue-600">
            Inspired by AI.
          </span>
        </h1>

        <p className="max-w-xl text-lg text-slate-600">
          Your AI Learning Companion for Cambridge & IGCSE Success.
        </p>

        <div className="flex gap-4">

          <button className="rounded-full bg-blue-600 px-10 py-4 font-semibold text-white hover:bg-blue-700">
            Start Free
          </button>

          <button className="rounded-full border border-slate-300 px-10 py-4 font-semibold hover:bg-slate-100">
            Watch Demo
          </button>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex flex-1 justify-center">

        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

          <p className="text-sm font-semibold text-blue-600">
            Mission Control
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Good Morning 👋
          </h3>

          <p className="mt-2 text-slate-600">
            Continue your AI learning journey.
          </p>

          <div className="mt-8 rounded-2xl bg-blue-50 p-5">

            <p className="font-semibold">
              Today's Mission
            </p>

            <p className="mt-2 text-slate-600">
              Complete one ICT lesson
            </p>

          </div>

          <div className="mt-4 rounded-2xl bg-slate-100 p-5">

            <p className="font-semibold">
              Nova Recommendation
            </p>

            <p className="mt-2 text-slate-600">
              Revise Databases today.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}