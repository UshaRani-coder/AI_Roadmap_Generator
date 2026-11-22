

export default function RoadmapHeader({ roadmap, onSave, saveStatus }) {
  return (
    <section className="mx-auto mt-16 max-w-5xl px-4 pt-10 pb-8 sm:mt-20 sm:px-6 sm:pt-12 sm:pb-10">
      <p className="mb-3 text-sm font-medium text-accent">
        Your personalized roadmap
      </p>

      <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {roadmap.title}
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
        {roadmap.description}
      </p>
<div className="mt-3 flex flex-col gap-4 ">
       <div className=" flex flex-col gap-2  sm:flex-row sm:flex-wrap sm:gap-3">
         <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 sm:justify-start sm:gap-3 sm:rounded-full sm:py-2.5">
           <span className="text-xs font-medium uppercase tracking-wide text-muted">
             Timeline
           </span>

           <span className="hidden h-3.5 w-px bg-border sm:block" />

           <span className="text-sm font-medium text-foreground">
             {roadmap.duration}
           </span>
         </div>

         <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 sm:justify-start sm:gap-3 sm:rounded-full sm:py-2.5">
           <span className="text-xs font-medium uppercase tracking-wide text-muted">
             Time per day
           </span>

           <span className="hidden h-3.5 w-px bg-border sm:block" />

           <span className="text-sm font-medium text-foreground">
             {roadmap.timePerDay}
           </span>
         </div>

         <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 sm:justify-start sm:gap-3 sm:rounded-full sm:py-2.5">
           <span className="text-xs font-medium uppercase tracking-wide text-muted">
             Experience
           </span>

           <span className="hidden h-3.5 w-px bg-border sm:block" />

          <span className="text-sm font-medium text-foreground">
             {roadmap.experience}
           </span>
         </div>
       </div>

      <div className="flex sm:justify-start">
    <button
      type="button"
      onClick={onSave}
      disabled={saveStatus === "saving" || saveStatus === "saved"}
      className="cursor-pointer inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-all hover:border-accent/60 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {saveStatus === "saved" ? (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
          Roadmap Saved
        </>
      ) : (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          {saveStatus === "saving" ? "Saving..." : "Save Roadmap"}
        </>
      )}
    </button>
  </div>
</div>
    </section>
  );
}
