import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import GuestRoadmapMigration from "@/components/auth/GuestRoadmapMigration.js";
import {
  calculateOverallProgress,
  getRoadmapProgressStats,
} from "@/lib/roadmapProgress";
import ShareButton from "@/components/dashboard/ShareButton.jsx";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Protect the dashboard
  if (error || !user) {
    redirect("/login");
  }

  // Fetch user's roadmaps
  const { data: roadmaps, error: roadmapsError } = await supabase
    .from("roadmaps")
    .select(
      "id, title, description, roadmap_data, progress, created_at, last_accessed_at, is_public, share_id",
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (roadmapsError) {
    console.error("Error fetching roadmaps:", roadmapsError);
  }

  const savedRoadmaps = roadmaps || [];

  // Find the most recently accessed roadmap
  const continueRoadmap = savedRoadmaps.reduce((latest, roadmap) => {
    if (!latest) return roadmap;

    const latestAccess = latest.last_accessed_at
      ? new Date(latest.last_accessed_at).getTime()
      : 0;

    const currentAccess = roadmap.last_accessed_at
      ? new Date(roadmap.last_accessed_at).getTime()
      : 0;

    if (currentAccess > latestAccess) return roadmap;

    if (
      currentAccess === latestAccess &&
      new Date(roadmap.created_at) > new Date(latest.created_at)
    ) {
      return roadmap;
    }

    return latest;
  }, null);

  const continueProgress = continueRoadmap
    ? calculateOverallProgress(
        continueRoadmap.roadmap_data || { phases: [] },
        continueRoadmap.progress || { completedTasks: [] },
      )
    : 0;

  const roadmapStats = savedRoadmaps.map((roadmap) =>
    getRoadmapProgressStats(
      roadmap.roadmap_data || { phases: [] },
      roadmap.progress || { completedTasks: [] },
    ),
  );

  const totalRoadmaps = savedRoadmaps.length;

  const completedRoadmaps = roadmapStats.filter(
    (stats) => stats.totalTasks > 0 && stats.percentage === 100,
  ).length;

  const inProgressRoadmaps = roadmapStats.filter(
    (stats) => stats.percentage > 0 && stats.percentage < 100,
  ).length;

  const totalTasks = roadmapStats.reduce(
    (total, stats) => total + stats.totalTasks,
    0,
  );

  const totalCompletedTasks = roadmapStats.reduce(
    (total, stats) => total + stats.completedTasks,
    0,
  );

  const overallProgress =
    totalTasks === 0 ? 0 : Math.round((totalCompletedTasks / totalTasks) * 100);

  const displayName = user.user_metadata?.full_name;

  const cookieStore = await cookies();

  const showMigrationLoader =
    cookieStore.get("roadmapMigrationPending")?.value === "1";

  return (
    <main className="min-h-screen bg-background px-6 py-32">
      <GuestRoadmapMigration initialIsMigrating={showMigrationLoader} />

      <div className="mx-auto max-w-7xl space-y-12">
        {/* Welcome Section */}

        <section className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Welcome back{displayName ? `, ${displayName}` : ""}!
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Manage your roadmaps, track your progress, and pick up right where
              you left off.
            </p>
          </div>

          <Link
            href="/onboarding"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-accent/10"
          >
            <span className="text-xl leading-none">+</span>
            Create New Roadmap
          </Link>
        </section>

        {/* Overview Section */}
        <section>
          <h2 className="text-xl font-semibold text-foreground">Overview</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Total Roadmaps */}
            <div className="rounded-xl border border-border p-6">
              <p className="text-sm text-muted-foreground">Total Roadmaps</p>

              <p className="mt-3 text-3xl font-semibold text-foreground">
                {totalRoadmaps}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                All your created roadmaps
              </p>
            </div>

            {/* In Progress */}
            <div className="rounded-xl border border-border p-6">
              <p className="text-sm text-muted-foreground">In Progress</p>

              <p className="mt-3 text-3xl font-semibold text-foreground">
                {inProgressRoadmaps}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                Roadmaps you're currently working on
              </p>
            </div>

            {/* Completed */}
            <div className="rounded-xl border border-border p-6">
              <p className="text-sm text-muted-foreground">Completed</p>

              <p className="mt-3 text-3xl font-semibold text-foreground">
                {completedRoadmaps}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                Roadmaps you've completed
              </p>
            </div>

            {/* Overall Progress */}
            <div className="rounded-xl border border-border p-6">
              <p className="text-sm text-muted-foreground">Overall Progress</p>

              <p
                className={`mt-3 text-3xl font-semibold ${
                  overallProgress >= 90 ? "text-green-500" : "text-foreground"
                }`}
              >
                {overallProgress}%
              </p>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]">
                <div
                  className={`h-full rounded-full transition-all ${
                    overallProgress >= 90 ? "bg-green-500" : "bg-accent"
                  }`}
                  style={{ width: `${overallProgress}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                Across your roadmaps
              </p>
            </div>
          </div>
        </section>

        {/* Continue Working Section */}
        {continueRoadmap && (
          <section>
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {continueProgress === 100
                    ? "Recently Accessed"
                    : "Continue Working"}
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {continueProgress === 100
                    ? "🎉Amazing work! You've completed every task in this roadmap."
                    : "Pick up where you left off."}
                </p>
              </div>

              <span className="text-sm text-muted-foreground">
                {continueProgress}% completed
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-border p-5">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground">
                  {continueRoadmap.title}
                </h3>

                {continueProgress === 100 && (
                  <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500">
                    ✓ Completed
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {continueRoadmap.description}
              </p>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]">
                <div
                  className={`h-full rounded-full transition-all ${
                    continueProgress === 100 ? "bg-green-500" : "bg-accent"
                  }`}
                  style={{ width: `${continueProgress}%` }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {continueRoadmap.roadmap_data?.phases?.length ?? 0} Phases
                </span>

                <Link
                  href={`/roadmap?id=${continueRoadmap.id}`}
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 ${
                    continueProgress === 100 ? "bg-green-500" : "bg-accent"
                  }`}
                >
                  {continueProgress === 100 ? "View Roadmap" : "Continue"}
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Roadmaps Section */}
        <section>
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              My Roadmaps
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              All your saved roadmaps in one place.
            </p>
          </div>

          <div className="mt-5">
            {savedRoadmaps.length === 0 ? (
              <div className="rounded-xl border border-border px-6 py-12 text-center">
                <h3 className="font-semibold text-foreground">
                  No roadmaps yet
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Start by creating your first personalized roadmap.
                </p>

                <Link
                  href="/onboarding"
                  className="mt-5 inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
                >
                  Create Your First Roadmap
                </Link>
              </div>
            ) : (
              <div className="grid sm:items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedRoadmaps.map((roadmap) => (
                  <article
                    key={roadmap.id}
                    className="flex h-full flex-col rounded-xl border border-border p-6 transition-colors hover:border-accent"
                  >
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
                        <span>
                          {roadmap.roadmap_data?.phases?.length ?? 0} Phases
                        </span>

                        <span>
                          {new Date(roadmap.created_at).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>

                      <p className="mt-5 text-sm font-medium text-accent">
                        Open Roadmap →
                      </p>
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
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
