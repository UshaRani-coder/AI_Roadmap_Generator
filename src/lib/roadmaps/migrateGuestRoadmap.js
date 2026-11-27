import { createClient } from "@/lib/supabase/client";

let migrationPromise = null;

export function migrateGuestRoadmap() {
  if (migrationPromise) {
    return migrationPromise;
  }

  migrationPromise = performMigration().finally(() => {
    migrationPromise = null;
  });

  return migrationPromise;
}

async function performMigration() {
  try {
    const pendingRoadmap = sessionStorage.getItem("pendingRoadmap");

    // No guest roadmap to migrate
    if (!pendingRoadmap) {
      return { success: true, migrated: false };
    }

    const { roadmap, answers } = JSON.parse(pendingRoadmap);

    if (!roadmap?.title || !roadmap?.phases || !answers) {
      throw new Error("Invalid pending roadmap data.");
    }

    // Verify authenticated user
    const supabase = createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw authError || new Error("Unable to verify user.");
    }

    // Save guest roadmap to Supabase
    const { error: saveError } = await supabase.from("roadmaps").insert({
      user_id: user.id,
      title: roadmap.title,
      description: roadmap.description,
      roadmap_data: roadmap,
      input_answers: answers,
    });

    if (saveError) throw saveError;

    // Remove temporary data only after successful saving
    sessionStorage.removeItem("pendingRoadmap");

    return { success: true, migrated: true };
  } catch (error) {
    console.error("Guest roadmap migration failed:", error);

    return { success: false, migrated: false, error };
  }
}
