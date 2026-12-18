import Link from "next/link";
import ShareButton from "@/components/dashboard/ShareButton";

export default function RoadmapCard({ roadmap }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border p-6 transition-colors hover:border-accent">
      <Link
        href={`/roadmap?id=${roadmap.id}`}
        className="group flex flex-1 flex-col"
      >
        <h3 className="font-semibold text-foreground transition-colors group-hover:text-accent line-clamp-2 md:line-clamp-1">
          {roadmap.title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {roadmap.description}
        </p>

        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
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
