import ExportRoadmapButton from "@/components/export/ExportRoadmapButton";

export default function RoadmapHeader({
  roadmap,
  progress,
  overallProgress,
  onSave,
  saveStatus,
  onEditAnswers,
  onRegenerate,
  isRegenerating,
  roadmapAnswers,
  readOnly = false,
}) {
  const totalTasks = roadmap.phases.reduce(
    (total, phase) => total + phase.actions.length,
    0,
  );

  const completedTaskIds = new Set(progress.completedTasks);

  const completedTasks = roadmap.phases.reduce(
    (total, phase) =>
      total +
      phase.actions.filter((task) => completedTaskIds.has(task.id)).length,
    0,
  );
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4 pt-10 pb-8 sm:mt-20 sm:px-6 sm:pt-12 sm:pb-10">
      <p className="mb-3 text-sm font-medium text-accent">
        {readOnly ? "Shared roadmap" : "Your personalized roadmap"}
      </p>

      <h1 className="max-w-4xl text-3xl font-semibold  text-foreground sm:text-4xl ">
        {roadmap.title}
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
        {roadmap.description}
      </p>

      <div className="mt-3 flex flex-col gap-4 ">
        <div className=" flex flex-col gap-2  sm:flex-row sm:flex-wrap sm:gap-3">
          <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-5">
            {/* Timeline */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                >
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Timeline
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {roadmap.duration}
                </span>
              </div>
            </div>

            {/* Time per day */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Time per day
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {roadmap.timePerDay}
                </span>
              </div>
            </div>

            {/* Experience */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                >
                  <path d="M4 20v-4" />
                  <path d="M10 20V10" />
                  <path d="M16 20V4" />
                  <path d="M22 20H2" />
                </svg>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Experience
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {roadmap.experience}
                </span>
              </div>
            </div>
          </div>
        </div>

        {(!readOnly || onSave) && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            {!readOnly && (
              <>
                {/* Edit Answers */}
                <button
                  type="button"
                  onClick={onEditAnswers}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-all hover:border-accent/60 hover:bg-accent/15 sm:w-auto"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                  </svg>
                  Edit Answers
                </button>

                {/* Regenerate Roadmap */}
                <button
                  type="button"
                  onClick={onRegenerate}
                  disabled={!roadmapAnswers || isRegenerating}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-all hover:border-accent/60 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={isRegenerating ? "animate-spin" : ""}
                  >
                    <path d="M20 7v5h-5" />
                    <path d="M4 17v-5h5" />
                    <path d="M5.6 9a7 7 0 0 1 11.5-2L20 12" />
                    <path d="M4 12l2.9 5a7 7 0 0 0 11.5-2" />
                  </svg>
                  {isRegenerating ? "Regenerating..." : "Regenerate Roadmap"}
                </button>
              </>
            )}

            {/* Save Roadmap */}
            {onSave && (
              <button
                type="button"
                onClick={onSave}
                disabled={saveStatus === "saving" || saveStatus === "saved"}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-all hover:border-accent/60 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {saveStatus === "saved" ? (
                  <>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                    Roadmap Saved
                  </>
                ) : (
                  <>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                    {saveStatus === "saving"
                      ? "Saving..."
                      : readOnly
                        ? "Save to My Roadmaps"
                        : "Save Roadmap"}
                  </>
                )}
              </button>
            )}
            
            {/* Export PDF */}
            <ExportRoadmapButton
              roadmap={roadmap}
              progress={progress}
              overallProgress={overallProgress}
            />
          </div>
        )}
      </div>

      <div
        className={`mt-8 rounded-2xl border p-5 transition-colors duration-300 sm:p-6 ${
          overallProgress === 100
            ? "border-green-500/30 bg-green-500/5"
            : "border-border bg-card"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">
              {overallProgress === 100
                ? "Roadmap Completed"
                : "Overall Progress"}
            </p>

            <p className="mt-1 text-xs text-muted">
              {overallProgress === 100
                ? "You've successfully completed your journey!"
                : "Keep moving forward, one task at a time."}
            </p>
          </div>

          <span
            className={`text-2xl font-semibold tabular-nums ${
              overallProgress === 100 ? "text-green-500" : "text-accent"
            }`}
          >
            {overallProgress}%
          </span>
        </div>

        <div
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-valuenow={overallProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall roadmap progress"
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              overallProgress === 100 ? "bg-green-500" : "bg-accent"
            }`}
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-muted">
          {completedTasks} of {totalTasks} tasks completed
        </p>

        {overallProgress === 100 && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
            <span className="text-3xl" role="img" aria-label="Celebration">
              🎉
            </span>

            <div>
              <p className="text-sm font-semibold text-green-500">
                Amazing work! You did it!
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Every task is completed. Take a moment to celebrate how far
                you've come!
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
