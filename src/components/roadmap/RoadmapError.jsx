
export default function RoadmapError({ error, onRetry }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h2 className="text-xl md:text-2xl font-semibold">
          Something went wrong
        </h2>

        <p className="mt-3 text-sm text-muted md:text-md">{error}</p>

        <button
          onClick={onRetry}
          className="mt-6 rounded-lg bg-accent px-5 py-2 text-sm text-white cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
