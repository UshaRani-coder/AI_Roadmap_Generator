export default function ExperienceStep({ value, onChange }) {
  return (
    <section>
      <p className="mb-3 text-xs sm:mb-4 sm:text-sm font-medium text-accent">
        Tell us about your experience
      </p>

      <h1 className="text-3xl font-semibold leading-[1.4]  text-foreground sm:text-4xl md:text-5xl">
        What experience do you have with this?
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
        Tell us about anything you've learned, tried, built, or experienced so
        far. It's completely fine if you're starting from zero.
      </p>

      <div className="mt-7 sm:mt-10">
        <textarea
          value={value}
          aria-label="Describe your experience"
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. I'm completely new to this..."
          rows={5}
          className="min-h-48 w-full resize-none rounded-2xl border border-border bg-card/40 px-4 py-4 text-sm leading-6 text-foreground outline-none backdrop-blur transition-all duration-200 placeholder:text-muted-foreground focus:border-accent/60 focus:ring-2 focus:ring-accent/10 sm:min-h-56 sm:px-5 sm:py-4 sm:text-base sm:leading-7"
        />

        <p className="mt-3 text-[11px] leading-5 text-muted sm:text-xs">
          No experience is perfectly fine. Just tell us where you're starting
          from.
        </p>
      </div>
    </section>
  );
}
