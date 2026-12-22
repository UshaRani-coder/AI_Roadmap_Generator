import Link from "next/link";
import ShareButton from "@/components/dashboard/ShareButton";

export default function RoadmapCard({ roadmap }) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-border p-4 transition-colors hover:border-accent sm:p-5 lg:p-6">
      <Link
        href={`/roadmap?id=${roadmap.id}`}
      className="group flex min-w-0 flex-1 flex-col"
      >
        <h3 className="break-words font-semibold text-foreground transition-colors group-hover:text-accent line-clamp-2">
          {roadmap.title}
        </h3>

        <p className="mt-2 break-words text-sm text-muted-foreground line-clamp-2">
          {roadmap.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{roadmap.roadmap_data?.phases?.length ?? 0} Phases</span>

          <span>
            {new Date(roadmap.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <p className="mt-5 text-sm font-medium text-accent">Open Roadmap →</p>
      </Link>

      <div className="mt-auto pt-5">
        <ShareButton
          roadmapId={roadmap.id}
          title={roadmap.title}
          initialIsPublic={roadmap.is_public}
          initialShareId={roadmap.share_id}
        />
      </div>
    </article>
  );
}
