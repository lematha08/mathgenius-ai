import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Nova <span className="text-blue-400">Insight</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              AI-powered learning built for Cambridge students, parents and
              educators.
            </p>

            <div className="mt-8 border-l-4 border-blue-500 pl-4">
              <p className="italic text-slate-400">
                Created by a Teacher.
                <br />
                Powered by Purpose.
              </p>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-5 font-semibold text-white">Platform</h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="#features"
                  className="transition hover:text-blue-400"
                >
                  Features
                </Link>
              </li>

              <li>
                <Link
                  href="#subjects"
                  className="transition hover:text-blue-400"
                >
                  Subjects
                </Link>
              </li>

              <li>
                <Link
                  href="#pricing"
                  className="transition hover:text-blue-400"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  href="#faq"
                  className="transition hover:text-blue-400"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 font-semibold text-white">Company</h3>

            <ul className="space-y-3">
              <li>
                <Link href="#" className="transition hover:text-blue-400">
                  About
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-blue-400">
                  Contact
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-blue-400">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-blue-400">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold text-white">Contact</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="break-all">
                  novainsight26@gmail.com
                </span>
              </div>

              <p className="text-sm leading-6 text-slate-400">
                Questions or feedback?
                <br />
                We'd love to hear from you.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {year} Nova Insight. All rights reserved.
        </div>
      </div>
    </footer>
  );
}