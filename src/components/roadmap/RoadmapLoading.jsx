const loadingMessages = [
  "Understanding your goals...",
  "Designing your personalized phases...",
  "Organizing milestones and resources...",
];

export default function RoadmapLoading({ roadmapId, messageIndex }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          {roadmapId ? "Loading your roadmap" : "Crafting your roadmap"}
          <span className="text-accent">.</span>
        </h2>

        <div
          key={messageIndex}
          className="mt-5 flex items-center justify-center gap-3 animate-loading-message"
        >
          <span className="flex h-4 w-4 items-center justify-center">
            <span className="loading-check">
              <span className="loading-spinner" />
              <span className="loading-tick">✓</span>
            </span>
          </span>

          <p className="text-sm text-muted md:text-md">
            {loadingMessages[messageIndex]}
          </p>
        </div>
      </div>
    </main>
  );
}
