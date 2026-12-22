import Link from "next/link";

export default function ContinueRoadmap({ roadmap, progress }) {
  if (!roadmap) return null;

  const isCompleted = progress === 100;

  return (
    <section>
      <div className="flex gap-2 flex-row items-end justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {isCompleted ? "Recently Accessed" : "Continue Working"}
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            {isCompleted
              ? "🎉 Amazing work! You've completed every task in this roadmap."
              : "Pick up where you left off."}
          </p>
        </div>

        <span className="text-xs text-muted-foreground min-[500px]:text-sm">
          {progress}% completed
        </span>
      </div>

      <div className="mt-5 min-w-0 rounded-xl border border-border p-4 sm:p-5">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="min-w-0 break-words font-semibold text-foreground">
            {roadmap.title}
          </h3>

          {isCompleted && (
            <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500">
              ✓ Completed
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {roadmap.description}
        </p>

        <div
          role="progressbar"
          aria-label={`${roadmap.title} progress`}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]"
        >
          <div
            className={`h-full rounded-full transition-all ${
              isCompleted ? "bg-green-500" : "bg-accent"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            {roadmap.roadmap_data?.phases?.length ?? 0} Phases
          </span>

          <Link
            href={`/roadmap?id=${roadmap.id}`}
            className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 ${
              isCompleted ? "bg-green-500" : "bg-accent"
            }`}
          >
            {isCompleted ? "View Roadmap" : "Continue"}
          </Link>
        </div>
      </div>
    </section>
  );
}
