const timeOptions = [
  "Less than 30 minutes a day",
  "30–60 minutes a day",
  "1–2 hours a day",
  "2–4 hours a day",
  "4+ hours a day",
];

export default function TimeAvailabilityStep({ value, onChange }) {
  return (
    <section className="w-full min-w-0">
      <p className="mb-3 text-sm font-medium text-accent sm:mb-4">
        Let's plan around your schedule
      </p>

      <h1 className="max-w-3xl text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        How much time can you commit?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        Your roadmap should fit into your life, not the other way around.
      </p>

      <div className="mt-7 grid gap-2.5 sm:mt-9 sm:gap-3 md:mt-10">
        {timeOptions.map((option) => {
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
                className={`min-w-0 text-sm font-medium leading-5 sm:text-base ${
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
