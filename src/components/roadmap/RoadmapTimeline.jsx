import RoadmapPhase from "./RoadmapPhase";

export default function RoadmapTimeline({
  phases,
  progress,
  onToggleTask,
  onTogglePhase,
  readOnly = false,
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-6">
      <div className="mb-8">
        <p className="text-sm font-medium text-muted">YOUR JOURNEY</p>

        <h2 className="mt-2 text-2xl font-semibold text-foreground">
          Follow your roadmap
        </h2>
      </div>

      <div>
        {phases.map((phase, phaseIndex) => (
          <RoadmapPhase
            key={phase.id}
            phase={phase}
            progress={progress}
            onToggleTask={onToggleTask}
            onTogglePhase={onTogglePhase}
            phaseIndex={phaseIndex}
            readOnly={readOnly}
          />
        ))}
      </div>
    </section>
  );
}