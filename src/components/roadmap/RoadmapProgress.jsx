export default function RoadmapProgress({
  overallProgress,
  completedTasks,
  totalTasks,
}) {
  const isCompleted = overallProgress === 100;

  return (
    <div
      className={`mt-8 rounded-2xl border p-5 transition-colors duration-300 sm:p-6 ${
        isCompleted
          ? "border-green-500/30 bg-green-500/5"
          : "border-border bg-card"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-foreground">
            {isCompleted ? "Roadmap Completed" : "Overall Progress"}
          </p>

          <p className="mt-1 text-xs text-muted">
            {isCompleted
              ? "You've successfully completed your journey!"
              : "Keep moving forward, one task at a time."}
          </p>
        </div>

        <span
          className={`text-2xl font-semibold tabular-nums ${
            isCompleted ? "text-green-500" : "text-accent"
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
            isCompleted ? "bg-green-500" : "bg-accent"
          }`}
          style={{ width: `${overallProgress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-muted">
        {completedTasks} of {totalTasks} tasks completed
      </p>

      {isCompleted && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
          <span className="text-3xl" role="img" aria-label="Celebration">
            🎉
          </span>

          <div>
            <p className="text-sm font-semibold text-green-500">
              Amazing work! You did it!
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Every task is completed. Take a moment to celebrate how far you've
              come!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
