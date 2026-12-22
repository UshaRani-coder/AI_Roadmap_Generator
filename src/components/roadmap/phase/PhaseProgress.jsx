export default function PhaseProgress({
  completedTasks,
  totalTasks,
  phaseProgress,
  isPhaseCompleted,
}) {
  return (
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
  );
}
