export default function PhaseObjectives({
  focusAreas,
  actions,
  progress,
  onToggleTask,
  readOnly,
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <h3 className="mb-3 text-sm font-medium text-foreground">
          Key Focus Areas
        </h3>

        <ul className="space-y-2">
          {focusAreas?.map((item, index) => (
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
          {actions?.map((action) => {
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
  );
}
