import { createClient } from "@/lib/supabase/client";
import {
  addTaskIds,
  createInitialProgress,
  getProgressStorageKey,
} from "@/lib/roadmaps/roadmapProgress";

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

    if (!pendingRoadmap) {
      return { success: true, migrated: false };
    }

    const pendingData = JSON.parse(pendingRoadmap);
    const { roadmap, answers } = pendingData;

    if (!roadmap?.title || !roadmap?.phases || !answers) {
      throw new Error("Invalid pending roadmap data.");
    }

    // Ensure the roadmap has task IDs
    const roadmapWithTaskIds = addTaskIds(roadmap);

    // Retrieve or create a stable local ID
    const localId = pendingData.localId || crypto.randomUUID();

    // Preserve the local ID if it was missing
    if (!pendingData.localId) {
      sessionStorage.setItem(
        "pendingRoadmap",
        JSON.stringify({
          ...pendingData,
          roadmap: roadmapWithTaskIds,
          localId,
        }),
      );
    }

    // Retrieve guest progress
    const progressKey = getProgressStorageKey(localId);

    const savedProgress = localStorage.getItem(progressKey);

    const progress = savedProgress
      ? JSON.parse(savedProgress)
      : createInitialProgress();

    // Verify authenticated user
    const supabase = createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw authError || new Error("Unable to verify user.");
    }

    // Migrate roadmap and progress together
    const { error: saveError } = await supabase.from("roadmaps").insert({
      user_id: user.id,
      title: roadmapWithTaskIds.title,
      description: roadmapWithTaskIds.description,
      roadmap_data: roadmapWithTaskIds,
      input_answers: answers,
      progress,
    });

    if (saveError) throw saveError;

    // Remove temporary data only after successful saving
    localStorage.removeItem(progressKey);
    sessionStorage.removeItem("pendingRoadmap");

    return { success: true, migrated: true };
  } catch (error) {
    console.error("Guest roadmap migration failed:", error);

    return { success: false, migrated: false, error };
  }
}
