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
  {
    key: "overallProgress",
    label: "Overall Progress",
    description: "Tasks completed across all roadmaps",
    suffix: "%",
  },
];

export default function DashboardOverview({ stats }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground sm:text-xl">
        Overview
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {overviewCards.map((card) => {
          const isProgress = card.key === "overallProgress";
          const value = stats[card.key];

          return (
            <div
              key={card.key}
              className="min-w-0 rounded-xl border border-border p-4 sm:p-5 lg:p-6"
            >
              <p className="text-sm text-muted-foreground">{card.label}</p>

              <p
                className={`mt-3 text-3xl font-semibold ${
                  isProgress && value >= 90
                    ? "text-green-500"
                    : "text-foreground"
                }`}
              >
                {value}
                {card.suffix || ""}
              </p>

              {isProgress && (
                <div
                  role="progressbar"
                  aria-label="Overall roadmap progress"
                  aria-valuenow={value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      value >= 90 ? "bg-green-500" : "bg-accent"
                    }`}
                    style={{ width: `${value}%` }}
                  />
                </div>
              )}

              <p className="mt-2 text-xs text-muted-foreground">
                {isProgress
                  ? `${stats.totalCompletedTasks} of ${stats.totalTasks} tasks completed`
                  : card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
