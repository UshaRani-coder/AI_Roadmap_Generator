import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import GuestRoadmapMigration from "@/components/auth/GuestRoadmapMigration.jsx";
import DashboardOverview from "@/components/dashboard/DashboardOverview";
import { getDashboardData } from "@/lib/dashboardUtils";
import ContinueRoadmap from "@/components/dashboard/ContinueRoadmap";
import RoadmapList from "@/components/dashboard/RoadmapList";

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

  const { continueRoadmap, continueProgress, overviewStats } =
    getDashboardData(savedRoadmaps);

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
        <DashboardOverview stats={overviewStats} />

        {/* Continue Working Section */}
        <ContinueRoadmap
          roadmap={continueRoadmap}
          progress={continueProgress}
        />

        {/* Roadmaps Section */}
        <RoadmapList roadmaps={savedRoadmaps} />
      </div>
    </main>
  );
}
