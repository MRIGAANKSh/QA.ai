import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-[#F6FFF8] via-white to-[#ECFDF3]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div className="text-center lg:text-left">
            <span className="inline-flex rounded-full border border-green-200 bg-green-100 px-4 py-2 text-sm text-green-700">
              AI Powered Automation Testing
            </span>

            <h1 className="mt-6 text-5xl font-light tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              QA.ai
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg lg:mx-0">
              QA.ai is an intelligent automation testing platform designed to
              simplify software testing through AI-driven workflows. The project
              focuses on making testing faster, smarter and more reliable for
              developers and QA engineers.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="https://github.com/MRIGAANKSh"
                target="_blank"
                className="rounded-xl bg-green-600 px-6 py-3 text-center text-white transition hover:bg-green-700"
              >
                GitHub Profile
              </Link>

              <Link
                href="https://github.com/MRIGAANKSh/QA.ai"
                target="_blank"
                className="rounded-xl border border-green-600 px-6 py-3 text-center text-green-700 transition hover:bg-green-50"
              >
                Repository
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm rounded-3xl border border-green-100 bg-white p-6 shadow-xl sm:p-8">
              <Image
                src="/qr.jpg"
                alt="QA.ai QR"
                width={400}
                height={400}
                className="h-auto w-full rounded-2xl object-contain"
                priority
              />

              <p className="mt-5 text-center text-sm text-gray-500">
                Scan this QR code to visit the GitHub profile.
              </p>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:gap-8">
          {/* About */}
          <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
            <h2 className="text-2xl font-light text-gray-900">
              About QA.ai
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              QA.ai helps automate software testing using artificial intelligence.
              It reduces manual effort, improves test coverage and accelerates
              software delivery through intelligent automation.
            </p>

            <ul className="mt-8 space-y-3 text-gray-500">
              <li>✓ AI-assisted test generation</li>
              <li>✓ Automated execution</li>
              <li>✓ Smart reporting</li>
              <li>✓ Cross-platform support</li>
              <li>✓ Lightweight and developer friendly</li>
            </ul>
          </div>

          {/* Creator */}
          <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
            <h2 className="text-2xl font-light text-gray-900">
              About the Creator
            </h2>

            <p className="mt-6 text-gray-600">
              QA.ai is designed and maintained by
            </p>

            <h3 className="mt-2 text-3xl font-light text-green-700">
              Mrigaank Sharma
            </h3>

            <p className="mt-6 text-gray-600 leading-8">
              Passionate about Artificial Intelligence, Full Stack Development
              and Automation Engineering. Focused on building practical software
              solutions that improve developer productivity and software quality.
            </p>

            <Link
              href="https://github.com/MRIGAANKSh"
              target="_blank"
              className="mt-8 inline-flex text-green-700 hover:text-green-800"
            >
              Visit GitHub →
            </Link>
          </div>
        </section>

        {/* Support */}
        <section className="mt-16 rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-8 lg:mt-20 lg:p-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-light text-gray-900">
              Support the Project
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              If QA.ai has been useful to you, consider supporting the project
              by starring the repository, sharing it with your network or
              contributing to future improvements. Every contribution helps make
              the platform better for the community.
            </p>

            <Link
              href="https://github.com/MRIGAANKSh"
              target="_blank"
              className="mt-8 inline-flex rounded-xl bg-green-600 px-6 py-3 text-white transition hover:bg-green-700"
            >
              ⭐ Star on GitHub
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-green-100 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
            <p className="text-sm text-gray-500">
              QA.ai • AI Powered Automation Testing
            </p>

            <p className="text-sm text-gray-400">
              Designed & Developed by Mrigaank Sharma
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}