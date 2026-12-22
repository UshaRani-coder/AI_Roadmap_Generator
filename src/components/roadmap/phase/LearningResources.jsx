import { useState } from "react";

export default function LearningResources({ resources }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!resources?.length) return null;

  return (
    <div className="group mt-6 overflow-hidden rounded-xl border border-border bg-card sm:mt-8">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex w-full min-w-0 cursor-pointer items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-accent/[0.06] sm:gap-4 sm:p-5"
      >
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent sm:flex sm:h-10 sm:w-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground sm:text-base">
              Learning Resources
            </h3>

            <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
              Helpful materials to support this phase
            </p>

            <span className="mt-2 inline-flex rounded-full bg-accent/10 px-2 py-1 text-[10px] font-medium text-accent sm:hidden">
              {resources.length} resources
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden whitespace-nowrap rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent sm:inline-flex">
            {resources.length} resources
          </span>

          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition-transform sm:h-8 sm:w-8 ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-border px-3.5 py-3 sm:px-5 sm:py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="flex min-w-0 flex-col rounded-lg border border-border/70 bg-background/50 p-3.5 transition-colors hover:border-accent/30 sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent">
                    {resource.type}
                  </span>
                </div>

                <h4 className="mt-3 text-sm font-semibold leading-5 text-foreground">
                  {resource.title}
                </h4>

                {resource.url && (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-fit items-center gap-2 text-xs font-medium text-accent transition-colors hover:text-accent/80"
                  >
                    Explore resource
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
