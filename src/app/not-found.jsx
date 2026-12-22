import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col  justify-center bg-[#09090b] text-white">
      <section className="flex  flex-col items-center justify-center px-6 py-20">
        <div className="w-full max-w-2xl text-center">
          {/* Error code */}
          <div className="relative mb-8 inline-block">
            <h1 className="text-[120px] font-semibold leading-none tracking-[-0.09em] text-[#27242f] sm:text-[170px]">
              404
            </h1>

            {/* Hand-drawn route*/}
            <svg
              className="absolute -bottom-3 left-1/2 w-44 -translate-x-1/2 sm:w-56"
              viewBox="0 0 220 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 14C32 8 48 20 76 13C105 6 126 17 151 12C176 7 191 10 217 4"
                stroke="#8b7cff"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Message */}
          <div className="space-y-2 md:space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8b7cff]">
              Well, this is unexpected.
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              We can't find this page.
            </h2>
            <p className="mx-auto max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
              Try heading back home and we'll get you back on track.
            </p>
          </div>

          {/* Action */}
          <div className="mt-4 flex flex-col items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-hover active:scale-[0.98]"
            >
              Take me home
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </div>

          {/* Footer */}
          <p className="mt-6 text-xs text-zinc-600">
            Lost a page, not your progress.
          </p>
        </div>
      </section>
    </main>
  );
}
