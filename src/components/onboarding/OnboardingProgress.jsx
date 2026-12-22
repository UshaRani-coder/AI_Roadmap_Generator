export default function OnboardingProgress({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-6 sm:mb-8 md:mb-10">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-muted sm:text-sm">
        <span>Personalize your roadmap</span>
        <span>
          {currentStep} of {totalSteps}
        </span>
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-card">
        <div
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          className="h-full rounded-full bg-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
