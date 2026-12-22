const suggestions = [
  "Become a software engineer",
  "Become a pilot",
  "Start a YouTube channel",
  "Learn photography",
  "Start a business",
  "Learn a new language",
];

export default function GoalStep({ value, onChange }) {
  return (
    <section>
      <p className="mb-3 text-xs sm:mb-4 sm:text-sm font-medium text-accent">
        Let's start with your destination
      </p>

      <h1 className="text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        What do you want to achieve?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        It can be a career, a skill, a business, or any goal you want to work
        towards.
      </p>

      <div className="mt-4 sm:mt-10">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Learn guitar, start a business, become a software engineer, run a marathon..."
          rows={4}
          className="w-full resize-none rounded-2xl border border-border bg-card/40 px-4 py-4 sm:px-5 sm:py-4 text-sm text-foreground outline-none backdrop-blur transition-all duration-200 placeholder:text-muted-foreground focus:border-accent/60 focus:ring-2 focus:ring-accent/10  sm:text-base"
        />

        <p className="mt-3 text-xs text-muted">
          Be as specific or as open-ended as you want.
        </p>
      </div>

      <div className="mt-7 sm:mt-10">
        <p className="mb-3 text-[11px] sm:mb-4 sm:text-xs font-medium uppercase tracking-wider text-muted">
          Looking for Ideas?
        </p>

        <div className="flex flex-wrap gap-2.5">
          {suggestions.map((suggestion,index) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onChange(suggestion)}
              className={`rounded-full border border-border bg-card/30 px-3 py-2 text-xs text-muted transition-all duration-200 hover:border-accent/50 hover:bg-card-hover hover:text-foreground sm:px-4 sm:py-2.5 sm:text-sm ${
                index >= 3 ? "hidden sm:inline-flex" : ""
              }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
