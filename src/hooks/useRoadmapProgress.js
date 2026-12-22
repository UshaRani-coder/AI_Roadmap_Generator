import { useCallback } from "react";
import { toggleTaskProgress } from "@/lib/roadmaps/roadmapProgress.js";
import { saveGuestProgress } from "@/lib/roadmaps/roadmapStorage";

export function useRoadmapProgress({
  progress,
  setProgress,
  savedRoadmapId,
  localRoadmapId,
  supabase,
  setToast,
}) {
  const persistProgress = useCallback(
    async (updatedProgress) => {
      setProgress(updatedProgress);

      try {
        if (!savedRoadmapId) {
          if (!localRoadmapId) return;

          saveGuestProgress(localRoadmapId, updatedProgress);
          return;
        }

        const { error: updateError } = await supabase
          .from("roadmaps")
          .update({ progress: updatedProgress })
          .eq("id", savedRoadmapId);

        if (updateError) throw updateError;
      } catch (error) {
        console.error("Failed to persist roadmap progress:", error);

        setToast({
          type: "error",
          message: "Couldn't save your progress. Please try again.",
        });
      }
    },
    [savedRoadmapId, localRoadmapId, supabase, setProgress, setToast],
  );

  const handleToggleTask = useCallback(
    (taskId) => {
      const updatedProgress = toggleTaskProgress(progress, taskId);
      persistProgress(updatedProgress);
    },
    [progress, persistProgress],
  );

  return { handleToggleTask, persistProgress };
}
