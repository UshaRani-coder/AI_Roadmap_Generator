import Image from "next/image";

import roadmapImage from "@/images/roadmap.png";
import onboardingImage from "@/images/onboarding.png";
import dashboardImage from "@/images/dashboard.png";

const steps = [
  {
    number: "01",
    title: "Define your goal",
    description:
      "Tell us what you want to achieve and where you're starting from.",
  },
  {
    number: "02",
    title: "Get your roadmap",
    description:
      "Receive a structured plan with phases, actionable tasks and resources.",
  },
  {
    number: "03",
    title: "Make progress",
    description:
      "Track your work, complete milestones and pick up where you left off.",
  },
];

function AutoScrollPreview({ src, alt }) {
  return (
    <div className="roadmap-preview relative h-[320px] overflow-hidden bg-background sm:h-[420px] md:h-[520px] xl:h-[830px]">
      <Image
        src={src}
        alt={alt}
        priority
        className="roadmap-auto-scroll block h-auto w-full"
        sizes="(max-width: 1024px) 100vw, 65vw"
      />

      {/* Subtle bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:py-28"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[10%] top-[35%] h-96 w-96 rounded-full bg-accent/[0.06] blur-[130px]" />
      </div>
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent">
            How it works
          </p>

          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl">
            A clearer path starts with a plan.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:mt-5 sm:text-lg sm:leading-7">
            From your first idea to meaningful progress, everything starts with
            a roadmap built around you.
          </p>
        </div>

        {/* Steps */}
        <div className="mb-10 grid gap-6 border-y border-border py-6 sm:mb-12 sm:grid-cols-3 sm:gap-8 sm:py-7">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-4">
              <span className="pt-0.5 text-sm font-medium text-accent">
                {step.number}
              </span>

              <div>
                <h3 className="text-sm font-medium text-foreground sm:text-base">
                  {step.title}
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Product showcase */}
        <div className="relative mt-10 sm:mt-16">
          {/* Subtle background glow */}
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-accent/[0.025] blur-3xl" />

          <div className="grid min-w-0 items-stretch gap-4 sm:gap-5 xl:grid-cols-[1.65fr_1fr]">
            {/* Main roadmap preview */}
            <div className="group min-w-0 overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/30">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Your personalized roadmap
                  </p>

                  <p className="mt-0.5 text-xs text-muted">
                    A plan shaped around your goals
                  </p>
                </div>

                <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 text-[10px] font-medium tracking-wide text-accent">
                  YOUR PLAN
                </span>
              </div>

              <AutoScrollPreview
                src={roadmapImage}
                alt="RoadmapAI personalized roadmap with phases and progress"
              />
            </div>

            {/* Supporting previews */}
            <div className="grid min-w-0 items-stretch gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-1">
              {/* Onboarding */}
              <div className="group flex min-w-0 min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/30">
                <div className="shrink-0 px-4 py-3 sm:px-5">
                  <p className="text-sm font-medium text-foreground">
                    Start with your destination
                  </p>

                  <p className="mt-0.5 text-xs text-muted">
                    Tell us what you want to achieve.
                  </p>
                </div>

                <div className="relative overflow-hidden border-t border-border bg-background h-[240px] sm:h-[280px] md:h-[350px] xl:h-0 xl:flex-1">
                  <Image
                    src={onboardingImage}
                    alt="RoadmapAI onboarding experience"
                    fill
                    className="object-contain object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1280px) 50vw, 35vw"
                  />
                </div>
              </div>

              {/* Dashboard */}
              <div className="group flex min-w-0 min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/30">
                <div className="shrink-0 px-4 py-3 sm:px-5">
                  <p className="text-sm font-medium text-foreground">
                    Keep moving forward
                  </p>

                  <p className="mt-0.5 text-xs text-muted">
                    Your roadmaps and progress, in one place.
                  </p>
                </div>

                <div className="relative overflow-hidden border-t border-border bg-background h-[240px] sm:h-[280px] md:h-[350px] xl:h-0 xl:flex-1">
                  <Image
                    src={dashboardImage}
                    alt="RoadmapAI dashboard and progress overview"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 35vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
