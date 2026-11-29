export default function RoadmapPhase({
  phase,
  progress,
  onToggleTask,
  onTogglePhase,
}) {
  const completedTasks = phase.actions.filter((action) =>
    progress.completedTasks.includes(action.id),
  ).length;

  const totalTasks = phase.actions.length;
  const allTasksCompleted = totalTasks > 0 && completedTasks === totalTasks;

  const isPhaseCompleted = progress.completedPhases.includes(phase.id);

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
                  <label className="group flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={() => onToggleTask(action.id)}
                      className="peer sr-only"
                    />

                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isCompleted
                          ? "border-[#8b7cff] bg-[#8b7cff]"
                          : "border-muted/50 bg-transparent group-hover:border-[#8b7cff]"
                      }`}
                    >
                      {isCompleted && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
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
                        isCompleted
                          ? "text-muted line-through"
                          : "text-muted group-hover:text-foreground"
                      }`}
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

      {/* Phase Progress */}
      <div className="mt-6 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Phase Progress
            </h3>

            <p className="mt-1 text-xs text-muted">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>

          <span className="text-sm font-semibold text-accent">
            {phaseProgress}%
          </span>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${phaseProgress}%` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs text-muted">
            {isPhaseCompleted
              ? "Phase completed"
              : "Ready to complete this phase?"}
          </span>

          <button
            type="button"
            disabled={!allTasksCompleted && !isPhaseCompleted}
            onClick={() => onTogglePhase(phase.id)}
            className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isPhaseCompleted ? "Mark as incomplete" : "Complete phase"}
          </button>
        </div>
      </div>

      {/* Success Indicators */}
      {phase.successIndicators?.length > 0 && (
        <div className="mt-8 rounded-xl border border-border bg-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              Success Indicators
            </h3>

            <p className="mt-1 text-xs leading-5 text-muted">
              What you should achieve before completing this phase.
            </p>
          </div>

          <ul className="space-y-3">
            {phase.successIndicators.map((indicator, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm leading-6 text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {indicator}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
