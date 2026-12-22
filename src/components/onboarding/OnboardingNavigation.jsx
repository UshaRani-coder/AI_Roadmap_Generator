export default function OnboardingNavigation({
  currentStep,
  onBack,
  onContinue,
  disabled,
  totalSteps,
}) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3 sm:mt-8 md:mt-10">
      <button
        type="button"
        onClick={onBack}
        disabled={currentStep === 1}
        className="shrink-0 cursor-pointer rounded-xl px-3 py-3 text-sm font-medium text-muted transition-opacity disabled:opacity-30 sm:px-5"
      >
        ← Back
      </button>

      <button
        type="button"
        onClick={onContinue}
        disabled={disabled}
        className="min-w-0 rounded-xl bg-foreground px-4 py-3.5 text-xs font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 sm:px-6 sm:text-sm"
      >
        {currentStep === totalSteps ? "Generate My Roadmap" : "Continue →"}
      </button>
    </div>
  );
}
