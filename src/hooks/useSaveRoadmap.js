import { useCallback } from "react";
import {
  getGuestProgress,
  removeGuestProgress,
} from "@/lib/roadmaps/roadmapStorage";

export function useSaveRoadmap({
  supabase,
  router,
  saveStatus,
  setSaveStatus,
  roadmap,
  progress,
  localRoadmapId,
  savedRoadmapId,
  setSavedRoadmapId,
  setShowAuthModal,
  setToast,
}) {
  const handleSaveRoadmap = useCallback(async () => {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        setShowAuthModal(true);
        return;
      }

      if (saveStatus === "saved") return;

      setSaveStatus("saving");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw authError || new Error("Unable to verify user.");
      }

      const answers = JSON.parse(localStorage.getItem("roadmapAnswers"));

      const savedGuestProgress = localRoadmapId
        ? getGuestProgress(localRoadmapId)
        : null;

      const roadmapProgress = savedGuestProgress || progress;

      const { data: savedRoadmap, error: saveError } = await supabase
        .from("roadmaps")
        .insert({
          user_id: user.id,
          title: roadmap.title,
          description: roadmap.description,
          roadmap_data: roadmap,
          input_answers: answers,
          progress: roadmapProgress,
        })
        .select("id")
        .single();

      if (saveError) throw saveError;

      setSavedRoadmapId(savedRoadmap.id);
      setSaveStatus("saved");

      router.replace(`/roadmap?id=${savedRoadmap.id}`);

      setToast({
        type: "success",
        message: "Your roadmap has been saved successfully.",
      });

      if (localRoadmapId) {
        removeGuestProgress(localRoadmapId);
      }
    } catch (error) {
      console.error("Roadmap saving failed:", error);
      setSaveStatus("failed");
      setToast({
        type: "error",
        message: "We couldn't save your roadmap. Please try again.",
      });
    }
  }, [
    supabase,
    router,
    saveStatus,
    roadmap,
    progress,
    localRoadmapId,
    savedRoadmapId,
  ]);

  return handleSaveRoadmap;
}
