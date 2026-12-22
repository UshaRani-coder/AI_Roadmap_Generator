export default function AdditionalContextStep({ value, onChange }) {
  return (
    <section className="w-full min-w-0">
      <p className="mb-3 text-sm font-medium text-accent sm:mb-4">
        One last thing
      </p>

      <h1 className="max-w-3xl text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        Anything else we should know?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        Share any preferences, challenges, or details that could help us make
        your roadmap more relevant.
      </p>

      <div className="mt-7 sm:mt-9 md:mt-10">
        <textarea
          value={value}
          aria-label="Additional information for your roadmap"
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. I work full-time, so I prefer learning in the evenings. I also want to keep the budget as low as possible..."
          rows={6}
          className="w-full resize-none rounded-2xl border border-border bg-card/40 px-4 py-4 text-sm leading-6 text-foreground outline-none backdrop-blur transition-all duration-200 placeholder:text-muted-foreground focus:border-accent/60 focus:ring-2 focus:ring-accent/10 sm:px-5 sm:py-4 sm:text-base sm:leading-7"
        />

        <p className="mt-3 text-xs leading-5 text-muted">
          Tell us anything that could help personalize your roadmap.
        </p>
      </div>
    </section>
  );
}
