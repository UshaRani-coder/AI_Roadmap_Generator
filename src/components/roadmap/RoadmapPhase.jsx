import PhaseProgress from "./phase/PhaseProgress";
import LearningResources from "./phase/LearningResources";
import SuccessIndicators from "./phase/SuccessIndicators";
import PhaseObjectives from "./phase/PhaseObjectives";

export default function RoadmapPhase({
  phase,
  progress,
  onToggleTask,
  readOnly = false,
}) {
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
      <PhaseObjectives
        focusAreas={phase.focusAreas}
        actions={phase.actions}
        progress={progress}
        onToggleTask={onToggleTask}
        readOnly={readOnly}
      />

      {/* Learning Resources */}
      <LearningResources resources={phase.learningResources} />

      {/* Phase Progress */}
      <PhaseProgress
        completedTasks={completedTasks}
        totalTasks={totalTasks}
        phaseProgress={phaseProgress}
        isPhaseCompleted={isPhaseCompleted}
      />

      {/* Success Indicators */}
      <SuccessIndicators indicators={phase.successIndicators} />
    </article>
  );
}
