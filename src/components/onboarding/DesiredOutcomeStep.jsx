export default function DesiredOutcomeStep({ value, onChange }) {
  return (
    <section className="w-full min-w-0">
      <p className="mb-3 text-sm font-medium text-accent sm:mb-4">
        Define your destination
      </p>

      <h1 className="max-w-3xl text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        What does success look like for you?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        Describe what you&apos;d like to accomplish. The more specific you are,
        the more personalized your roadmap can be.
      </p>

      <div className="mt-7 sm:mt-9 md:mt-10">
        <textarea
          value={value}
          aria-label="Describe your desired outcome"
          onChange={(e) => onChange(e.target.value)}
         placeholder="e.g. I want to build a successful career in tech and create a life I'm proud of..."
          rows={6}
          className="w-full resize-none rounded-2xl border border-border bg-card/40 px-4 py-4 text-sm leading-6 text-foreground outline-none backdrop-blur transition-all duration-200 placeholder:text-muted-foreground focus:border-accent/60 focus:ring-2 focus:ring-accent/10 sm:px-5 sm:py-4 sm:text-base sm:leading-7"
        />

        <p className="mt-3 text-xs leading-5 text-muted">
          You don&apos;t need to have everything figured out.
        </p>
      </div>
    </section>
  );
}
