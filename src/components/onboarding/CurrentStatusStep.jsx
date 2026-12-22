const currentStatus = [
  "I’m completely new to this",
  "I’ve started learning or exploring",
  "I’m actively working towards this",
  "I already have experience",
];

export default function CurrentStatusStep({ value, onChange }) {
  return (
    <section>
      <p className="mb-3 text-xs sm:mb-4 sm:text-sm font-medium text-accent">
        Tell us about your starting point
      </p>

      <h1 className="text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        Where are you right now?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        This helps us understand how far you are from your goal and create a
        roadmap that actually fits you.
      </p>

      <div className="mt-7 grid gap-2.5 sm:mt-10 sm:gap-3">
        {currentStatus.map((situation) => {
          const isSelected = value === situation;

          return (
            <button
              key={situation}
              type="button"
              onClick={() => onChange(situation)}
              className={`group flex min-h-14 items-center rounded-2xl border px-4 py-4 text-left transition-all duration-200 sm:p-5 ${
                isSelected
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card/40 hover:border-accent/50 hover:bg-card-hover"
              }`}
            >
              <span
                className={`text-sm leading-6 font-medium ${
                  isSelected ? "text-foreground" : "text-muted"
                }`}
              >
                {situation}
              </span>

              {isSelected && <span className="ml-2 text-accent">✓</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
