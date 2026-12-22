import { useState } from "react";

export default function SuccessIndicators({ indicators }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!indicators?.length) return null;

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
              <path d="m9 12 2 2 4-4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground sm:text-base">
              Success Indicators
            </h3>

            <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
              Key milestones to achieve in this phase
            </p>

            <span className="mt-2 inline-flex rounded-full bg-accent/10 px-2 py-1 text-[10px] font-medium text-accent sm:hidden">
              {indicators.length} milestones
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden whitespace-nowrap rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent sm:inline-flex">
            {indicators.length} milestones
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
          <div className="space-y-2.5 sm:space-y-3">
            {indicators.map((indicator, index) => (
              <div
                key={index}
                className="flex min-w-0 items-start gap-3 rounded-lg border border-border/70 bg-background/50 p-3 transition-colors hover:border-accent/30 sm:gap-3.5 sm:p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/10 text-[10px] font-semibold text-accent sm:h-7 sm:w-7 sm:text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="min-w-0 flex-1 break-words text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                  {indicator}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
