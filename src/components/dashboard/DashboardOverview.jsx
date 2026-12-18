const overviewCards = [
  {
    key: "totalRoadmaps",
    label: "Total Roadmaps",
    description: "All your created roadmaps",
  },
  {
    key: "inProgressRoadmaps",
    label: "In Progress",
    description: "Roadmaps you're currently working on",
  },
  {
    key: "completedRoadmaps",
    label: "Completed",
    description: "Roadmaps you've successfully completed",
  },
];

export default function DashboardOverview({ stats }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-foreground">Overview</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map((card) => (
          <div key={card.key} className="rounded-xl border border-border p-6">
            <p className="text-sm text-muted-foreground">{card.label}</p>

            <p className="mt-3 text-3xl font-semibold text-foreground">
              {stats[card.key]}
            </p>

            <p className="mt-2 text-xs text-muted-foreground">
              {card.description}
            </p>
          </div>
        ))}

        {/* Overall Progress */}
        <div className="rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground">Overall Progress</p>

          <p
            className={`mt-3 text-3xl font-semibold ${
              stats.overallProgress >= 90 ? "text-green-500" : "text-foreground"
            }`}
          >
            {stats.overallProgress}%
          </p>

          <div
            role="progressbar"
            aria-label="Overall roadmap progress"
            aria-valuenow={stats.overallProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]"
          >
            <div
              className={`h-full rounded-full transition-all ${
                stats.overallProgress >= 90 ? "bg-green-500" : "bg-accent"
              }`}
              style={{ width: `${stats.overallProgress}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            {stats.totalCompletedTasks} of {stats.totalTasks} tasks completed
          </p>
        </div>
      </div>
    </section>
  );
}
