import { useState } from "react";
import { generateRoadmap } from "@/lib/roadmaps/generateRoadmap";
import {
  addTaskIds,
  createInitialProgress,
} from "@/lib/roadmaps/roadmapProgress.js";
import {
  getRawPendingRoadmap,
  restorePendingRoadmap,
  getRawGuestProgress,
  restoreGuestProgress,
  savePendingRoadmap,
  saveGuestProgress,
} from "@/lib/roadmaps/roadmapStorage";

export function useRoadmapRegeneration({
  roadmapAnswers,
  savedRoadmapId,
  localRoadmapId,
  supabase,
  setRoadmap,
  setProgress,
  setSaveStatus,
  setToast,
}) {
  const [showRegenerateConfirm, setShowRegenerateConfirm] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  async function handleRegenerateRoadmap() {
    if (!roadmapAnswers || isRegenerating) return;

    setIsRegenerating(true);
    setShowRegenerateConfirm(false);

    try {
      const generatedRoadmap = await generateRoadmap(roadmapAnswers);

      if (
        !generatedRoadmap ||
        typeof generatedRoadmap !== "object" ||
        !["ready", "invalid_input", "needs_clarification"].includes(
          generatedRoadmap.status,
        ) ||
        typeof generatedRoadmap.message !== "string"
      ) {
        throw new Error("Invalid roadmap response.");
      }

      if (generatedRoadmap.status !== "ready") {
        throw new Error(
          generatedRoadmap.message ||
            "Unable to regenerate your roadmap. Please try again.",
        );
      }

      if (
        !Array.isArray(generatedRoadmap.phases) ||
        generatedRoadmap.phases.length < 3 ||
        generatedRoadmap.phases.length > 7
      ) {
        throw new Error("The generated roadmap is incomplete.");
      }

      const normalizedRoadmap = addTaskIds(generatedRoadmap);
      const initialProgress = createInitialProgress();

      if (savedRoadmapId) {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          throw authError || new Error("Please log in to continue.");
        }

        const { data, error: updateError } = await supabase
          .from("roadmaps")
          .update({
            title: normalizedRoadmap.title,
            description: normalizedRoadmap.description,
            roadmap_data: normalizedRoadmap,
            input_answers: roadmapAnswers,
            progress: initialProgress,
            last_accessed_at: new Date().toISOString(),
          })
          .eq("id", savedRoadmapId)
          .eq("user_id", user.id)
          .select("id")
          .single();

        if (updateError) throw updateError;
        if (!data) throw new Error("Unable to update your roadmap.");
      } else {
        if (!localRoadmapId) {
          throw new Error("Unable to identify your existing roadmap.");
        }

        const previousPending = getRawPendingRoadmap();
        const previousProgress = getRawGuestProgress(localRoadmapId);

        try {
          savePendingRoadmap({
            roadmap: normalizedRoadmap,
            answers: roadmapAnswers,
            localId: localRoadmapId,
          });

          saveGuestProgress(localRoadmapId, initialProgress);
        } catch (storageError) {
          restorePendingRoadmap(previousPending);
          restoreGuestProgress(localRoadmapId, previousProgress);
          throw storageError;
        }
      }

      setRoadmap(normalizedRoadmap);
      setProgress(initialProgress);
      setSaveStatus(savedRoadmapId ? "saved" : "guest");

      setToast({
        type: "success",
        message: "Your roadmap has been regenerated successfully!",
      });
    } catch (error) {
      console.error("Roadmap regeneration failed:", error);

      setToast({
        type: "error",
        message:
          error.message ||
          "Couldn't regenerate your roadmap. Please try again.",
      });
    } finally {
      setIsRegenerating(false);
    }
  }

  function handleRegenerateClick() {
    if (!isRegenerating) {
      setShowRegenerateConfirm(true);
    }
  }

  return {
    showRegenerateConfirm,
    setShowRegenerateConfirm,
    isRegenerating,
    handleRegenerateRoadmap,
    handleRegenerateClick,
  };
}
