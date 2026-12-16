import { useState } from "react";

export default function RoadmapPhase({
  phase,
  progress,
  onToggleTask,
  phaseIndex,
  readOnly = false,
}) {
  const [expandedPhases, setExpandedPhases] = useState([]);
  const [showLearningResources, setShowLearningResources] = useState(false);

  const completedTasks = phase.actions.filter((action) =>
    progress.completedTasks.includes(action.id),
  ).length;

  const totalTasks = phase.actions.length;
  

  const isPhaseCompleted = totalTasks > 0 && completedTasks === totalTasks;

  const phaseProgress = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <article className="relative border-l border-border pl-8 pb-12">
      {/* Timeline dot */}
      <div className="absolute -left-2 top-0 flex h-4 w-4 items-center justify-center rounded-full border border-accent/40 bg-background">
        <div className="h-1.5 w-1.5 rounded-full bg-accent" />
      </div>

      {/* Phase header */}
      <div className="mb-6">
        <p className="text-sm font-medium text-accent">
          PHASE {String(phase.id).padStart(2, "0")}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold text-foreground">
            {phase.title}
          </h2>

          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
            {phase.durationWeeks} {phase.durationWeeks === 1 ? "week" : "weeks"}
          </span>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {phase.description}
        </p>
      </div>

      {/* Focus Areas and Action Steps */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">
            Key Focus Areas
          </h3>

          <ul className="space-y-2">
            {phase.focusAreas?.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">
            Action Steps
          </h3>

          <ul className="space-y-3">
            {phase.actions?.map((action) => {
              const isCompleted = progress.completedTasks.includes(action.id);

              return (
                <li key={action.id}>
                  <label
                    className={`group flex items-start gap-3 ${
                      readOnly ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={() => onToggleTask?.(action.id)}
                      disabled={readOnly}
                      className="peer sr-only"
                    />

                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isCompleted
                          ? "border-[#8b7cff] bg-[#8b7cff]"
                          : "border-muted/50 bg-transparent"
                      } ${
                        !readOnly && !isCompleted
                          ? "group-hover:border-[#8b7cff]"
                          : ""
                      }`}
                    >
                      {isCompleted && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3 w-3"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                      )}
                    </span>

                    <span
                      className={`text-sm leading-6 transition-colors ${
                        isCompleted ? "text-muted line-through" : "text-muted"
                      } ${!readOnly ? "group-hover:text-foreground" : ""}`}
                    >
                      {action.title}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Learning Resources */}
      {phase.learningResources?.length > 0 && (
        <div className="group mt-6 sm:mt-8 overflow-hidden rounded-xl border border-border bg-card">
          {/* Learning Resources Header */}
          <button
            type="button"
            onClick={() => setShowLearningResources((prev) => !prev)}
            className="flex w-full min-w-0 cursor-pointer items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-accent/[0.06] sm:gap-4 sm:p-5"
          >
            <div className="flex min-w-0 flex-1 items-start gap-3">
              {/* Icon hidden on mobile */}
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

                {/* Resource count on mobile */}
                <span className="mt-2 inline-flex rounded-full bg-accent/10 px-2 py-1 text-[10px] font-medium text-accent sm:hidden">
                  {phase.learningResources.length} resources
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* Resource count on tablet and desktop */}
              <span className="hidden whitespace-nowrap rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent sm:inline-flex">
                {phase.learningResources.length} resources
              </span>

              {/* Expand / collapse arrow */}
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition-transform sm:h-8 sm:w-8 ${
                  showLearningResources ? "rotate-180" : ""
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

          {/* Learning Resources Content */}
          {showLearningResources && (
            <div className="border-t border-border px-3.5 py-3 sm:px-5 sm:py-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {phase.learningResources.map((resource, index) => (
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

                    {/* <p className="mt-2 flex-1 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                      {resource.description}
                    </p> */}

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
      )}

      {/* Phase Progress */}
      <div
        className={`mt-6 rounded-xl border p-5 ${
          isPhaseCompleted
            ? "border-green-500/30 bg-green-500/5"
            : "border-border bg-card"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Phase Progress
            </h3>

            <p className="mt-1 text-xs text-muted">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>

          <span
            className={`text-sm font-semibold ${
              isPhaseCompleted ? "text-green-500" : "text-accent"
            }`}
          >
            {phaseProgress}%
          </span>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isPhaseCompleted ? "bg-green-500" : "bg-accent"
            }`}
            style={{ width: `${phaseProgress}%` }}
          />
        </div>

        {isPhaseCompleted && (
          <div className="mt-4 flex items-start gap-2 text-xs font-medium text-green-500">
            <span>✓</span>
            <span>Phase completed!</span>
          </div>
        )}
      </div>

      {/* Success Indicators */}

      {phase.successIndicators?.length > 0 && (
        <div className="group mt-6 sm:mt-8 overflow-hidden rounded-xl border border-border bg-card">
          {/* Success Indicators Header */}
          <button
            type="button"
            onClick={() => {
              setExpandedPhases((prev) =>
                prev.includes(phaseIndex)
                  ? prev.filter((index) => index !== phaseIndex)
                  : [...prev, phaseIndex],
              );
            }}
            className="flex w-full min-w-0 cursor-pointer items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-accent/[0.06] sm:gap-4 sm:p-5"
          >
            <div className="flex min-w-0 flex-1 items-start gap-3">
              {/* Icon hidden on mobile */}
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

                {/* Milestone count below description on mobile */}
                <span className="mt-2 inline-flex rounded-full bg-accent/10 px-2 py-1 text-[10px] font-medium text-accent sm:hidden">
                  {phase.successIndicators.length} milestones
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* Milestone count on tablet and desktop */}
              <span className="hidden whitespace-nowrap rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent sm:inline-flex">
                {phase.successIndicators.length} milestones
              </span>

              {/* Expand / collapse arrow */}
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition-transform sm:h-8 sm:w-8 ${
                  expandedPhases.includes(phaseIndex) ? "rotate-180" : ""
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

          {/* Success Indicators Content */}
          {expandedPhases.includes(phaseIndex) && (
            <div className="border-t border-border px-3.5 py-3 sm:px-5 sm:py-4">
              <div className="space-y-2.5 sm:space-y-3">
                {phase.successIndicators.map((indicator, index) => (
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
      )}
    </article>
  );
}
