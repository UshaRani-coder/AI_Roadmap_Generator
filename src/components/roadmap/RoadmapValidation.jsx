
export default function RoadmapValidation({
  responseStatus,
  validationMessage,
  onUpdateAnswers,
}) {
  const isInvalidInput = responseStatus === "invalid_input";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          {isInvalidInput
            ? "Let's clarify your goal"
            : "A little more detail needed"}
          <span className="text-accent">.</span>
        </h2>

        <p className="mt-3 text-sm leading-6 text-muted md:text-md">
          {validationMessage}
        </p>

        <button
          onClick={onUpdateAnswers}
          className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white cursor-pointer transition hover:opacity-90"
        >
          Update My Answers
        </button>
      </div>
    </main>
  );
}
