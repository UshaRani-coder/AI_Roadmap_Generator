const timelineOptions = [
  "Less than 1 month",
  "1–3 months",
  "3–6 months",
  "6–12 months",
  "I'm flexible",
];

export default function TimelineStep({ value, onChange }) {
  return (
    <section className="w-full min-w-0">
      <p className="mb-3 text-sm font-medium text-accent sm:mb-4">Set your pace</p>

      <h1 className="max-w-3xl text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        What's your timeline?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        When would you ideally like to make meaningful progress towards your
        goal?
      </p>

      <div className="mt-7 grid gap-2.5 sm:mt-9 sm:gap-3 md:mt-10">
        {timelineOptions.map((option) => {
          const isSelected = value === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-xl border px-4 py-4 text-left transition-all duration-200 sm:min-h-16 sm:rounded-2xl sm:px-5 ${
                isSelected
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card/40 hover:border-accent/50 hover:bg-card-hover"
              }`}
            >
              <span
                className={`min-w-0 text-sm font-medium leading-5 sm:text-base  ${
                  isSelected ? "text-foreground" : "text-muted"
                }`}
              >
                {option}
              </span>

              {isSelected && <span className="text-accent">✓</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
