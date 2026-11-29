import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import GuestRoadmapMigration from "@/components/auth/GuestRoadmapMigration.js";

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
    .select("id, title, description, roadmap_data, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (roadmapsError) {
    console.error("Error fetching roadmaps:", roadmapsError);
  }

  // Fetch the most recently accessed roadmap
  const { data: continueRoadmap, error: continueError } = await supabase
    .from("roadmaps")
    .select("id, title, description, roadmap_data, last_accessed_at")
    .eq("user_id", user.id)
    .order("last_accessed_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (continueError) {
    console.error("Error fetching recently accessed roadmap:", continueError);
  }

  // Get all the roadmaps
  const savedRoadmaps = roadmaps || [];

  // Temporary dummy progress
  const continueProgress = 45;

  // Temporary dummy progress data
  const completedRoadmaps = 2;
  const inProgressRoadmaps = 3;
  const overallProgress = 45;

  const displayName = user.user_metadata?.full_name;

  const cookieStore = await cookies();

const showMigrationLoader =
  cookieStore.get("roadmapMigrationPending")?.value === "1";

  return (
    <main className="min-h-screen bg-background px-6 py-32">
  <GuestRoadmapMigration initialIsMigrating={showMigrationLoader} />

      <div className="mx-auto max-w-6xl space-y-12">
        {/* Welcome Section */}
        <section className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-foreground">
              Welcome{displayName ? `, ${displayName}` : ""}!
            </h1>

            <p className="mt-3 text-muted-foreground">
              Welcome to your RoadmapAI dashboard. Continue making progress
              toward your goals.
            </p>
          </div>

          <Link
            href="/onboarding"
            className="inline-flex w-fit items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
          >
            <span className="mr-2 inline-block text-3xl leading-none">+</span>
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
                {roadmaps?.length || 0}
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

              <p className="mt-3 text-3xl font-semibold text-foreground">
                {overallProgress}%
              </p>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]">
                <div
                  className="h-full rounded-full bg-accent transition-all"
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
                  Continue Working
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Pick up where you left off.
                </p>
              </div>

              <span className="text-sm text-muted-foreground">
                {continueProgress}% completed
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-border p-5">
              <h3 className="font-semibold text-foreground">
                {continueRoadmap.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {continueRoadmap.description}
              </p>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#33313F]">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${continueProgress}%` }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {continueRoadmap.roadmap_data?.phases?.length ?? 0} Phases
                </span>

                <Link
                  href={`/roadmap?id=${continueRoadmap.id}`}
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
                >
                  Continue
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
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedRoadmaps.map((roadmap) => (
                  <Link
                    key={roadmap.id}
                    href={`/roadmap?id=${roadmap.id}`}
                    className="group rounded-xl border border-border p-6 transition-colors hover:border-accent"
                  >
                    <h3 className="font-semibold text-foreground transition-colors group-hover:text-accent">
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
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
