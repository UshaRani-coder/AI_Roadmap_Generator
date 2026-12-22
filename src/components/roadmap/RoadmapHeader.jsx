import ExportRoadmapButton from "@/components/export/ExportRoadmapButton";
import ActionButton from "@/components/ui/ActionButton";
import RoadmapMetadata from "./RoadmapMetadata";
import RoadmapProgress from "./RoadmapProgress";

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
        <RoadmapMetadata roadmap={roadmap} />

        {(!readOnly || onSave) && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            {!readOnly && (
              <>
                {/* Edit Answers */}

                <ActionButton onClick={onEditAnswers}>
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
                </ActionButton>

                {/* Regenerate Roadmap */}
                <ActionButton
                  onClick={onRegenerate}
                  disabled={!roadmapAnswers || isRegenerating}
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
                </ActionButton>
              </>
            )}

            {/* Save Roadmap */}
            {onSave && (
              <ActionButton
                onClick={onSave}
                disabled={saveStatus === "saving" || saveStatus === "saved"}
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
              </ActionButton>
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

      <RoadmapProgress
        overallProgress={overallProgress}
        completedTasks={completedTasks}
        totalTasks={totalTasks}
      />
    </section>
  );
}
