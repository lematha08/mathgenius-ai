"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Nova Insight?",
    answer:
      "Nova Insight is an AI-powered learning platform designed to help Cambridge Lower Secondary and IGCSE students learn independently through personalised guidance, practice, and progress tracking.",
  },
  {
    question: "Which subjects are currently available?",
    answer:
      "Nova Maths and Nova Science are currently available. Additional academies including Languages, Business, ICT, and Future Skills will be introduced in future updates.",
  },
  {
    question: "Is Nova Insight aligned with the Cambridge curriculum?",
    answer:
      "Yes. All learning content is developed to support the Cambridge Lower Secondary and Cambridge IGCSE curriculum, making it an ideal companion for students and teachers.",
  },
  {
    question: "Can parents monitor their child's progress?",
    answer:
      "Yes. Parents can view learning progress, completed activities, strengths, and areas that need improvement through easy-to-understand reports.",
  },
  {
    question: "Will teachers be able to use Nova Insight?",
    answer:
      "Absolutely. Future releases will include teacher dashboards, assignment management, classroom insights, and student performance analytics.",
  },
  {
    question: "Do I need to install any software?",
    answer:
      "No. Nova Insight runs entirely in your web browser, allowing students to learn anytime, anywhere, on any modern device.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-600">
            Have questions? Here are the answers to the most common ones about
            Nova Insight.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-slate-200"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                className="flex w-full items-center justify-between bg-white px-6 py-5 text-left transition hover:bg-slate-50"
              >
                <span className="text-lg font-semibold text-slate-900">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`h-5 w-5 text-blue-600 transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === index && (
                <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
                  <p className="leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}