const metadataItems = [
  {
    label: "Timeline",
    valueKey: "duration",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  },
  {
    label: "Time per day",
    valueKey: "timePerDay",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    label: "Experience",
    valueKey: "experience",
    icon: (
      <>
        <path d="M4 20v-4" />
        <path d="M10 20V10" />
        <path d="M16 20V4" />
        <path d="M22 20H2" />
      </>
    ),
  },
];

export default function RoadmapMetadata({ roadmap }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-5">
      {metadataItems.map((item) => (
        <div key={item.valueKey} className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            >
              {item.icon}
            </svg>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
              {item.label}
            </span>

            <span className="text-sm font-semibold text-foreground">
              {roadmap[item.valueKey]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
