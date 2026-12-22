import { useEffect } from "react";
import {
  addTaskIds,
  createInitialProgress,
} from "@/lib/roadmaps/roadmapProgress.js";

export function useSavedRoadmap({
  roadmapId,
  roadmap,
  supabase,
  setLoading,
  setError,
  setRoadmap,
  setProgress,
  setRoadmapAnswers,
  setSavedRoadmapId,
  setSaveStatus,
}) {
  useEffect(() => {
    if (!roadmapId || roadmap) return;

    async function fetchRoadmap() {
      try {
        setLoading(true);
        setError(null);

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          throw new Error("Please log in to view this roadmap.");
        }

        const { data, error: fetchError } = await supabase
          .from("roadmaps")
          .select("id, roadmap_data, progress, input_answers")
          .eq("id", roadmapId)
          .eq("user_id", user.id)
          .single();

        if (fetchError) throw fetchError;

        const { error: updateError } = await supabase
          .from("roadmaps")
          .update({ last_accessed_at: new Date().toISOString() })
          .eq("id", roadmapId)
          .eq("user_id", user.id);

        if (updateError) {
          console.error("Failed to update last accessed time:", updateError);
        }

        const normalizedRoadmap = addTaskIds(data.roadmap_data);

        setRoadmap(normalizedRoadmap);
        setProgress(data.progress || createInitialProgress());
        setRoadmapAnswers(data.input_answers);
        setSavedRoadmapId(data.id);
        setSaveStatus("saved");
      } catch (err) {
        console.error("Error loading saved roadmap:", err);
        setError("Unable to load this roadmap. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchRoadmap();
  }, [roadmapId, supabase, roadmap]);
}
