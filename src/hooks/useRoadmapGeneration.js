
import { useEffect } from "react";

import { generateRoadmap } from "@/lib/roadmaps/generateRoadmap";

import {
  addTaskIds,
  createInitialProgress,
} from "@/lib/roadmaps/roadmapProgress";

import {
  getPendingRoadmap,
  savePendingRoadmap,
  removePendingRoadmap,
  getGuestProgress,
  saveGuestProgress,
} from "@/lib/roadmaps/roadmapStorage";

export const loadingMessages = [
  "Understanding your goals...",
  "Designing your personalized phases...",
  "Organizing milestones and resources...",
];

export function useRoadmapGeneration({
  roadmapId,
  editId,
  retryCount,
  hasGenerated,
  supabase,
  router,
  setLoading,
  setError,
  setValidationMessage,
  setResponseStatus,
  setMessageIndex,
  setSaveStatus,
  setRoadmapAnswers,
  setRoadmap,
  setLocalRoadmapId,
  setProgress,
  setSavedRoadmapId,
  setToast,
}) {
  function initializeGuestRoadmap(
    roadmapData,
    existingLocalId,
    resetProgress = false,
  ) {
    const normalizedRoadmap = addTaskIds(roadmapData);
    const localId = existingLocalId || crypto.randomUUID();

    let initialProgress = createInitialProgress();

    if (!resetProgress) {
      const savedProgress = getGuestProgress(localId);

      if (savedProgress) {
        initialProgress = savedProgress;
      }
    }

    setRoadmap(normalizedRoadmap);
    setLocalRoadmapId(localId);
    setProgress(initialProgress);

    saveGuestProgress(localId, initialProgress);

    return { normalizedRoadmap, localId, initialProgress };
  }

  useEffect(() => {
    if (roadmapId && !editId) return;

    if (hasGenerated.current) return;

    hasGenerated.current = true;

    async function createRoadmap() {
      try {
        setLoading(true);
        setError(null);
        setValidationMessage(null);
        setResponseStatus(null);
        setMessageIndex(0);
        setSaveStatus("idle");

        // Retrieve onboarding answers
        const savedAnswers = localStorage.getItem("roadmapAnswers");

        if (!savedAnswers) {
          throw new Error("No roadmap answers found.");
        }

        const answers = JSON.parse(savedAnswers);
        setRoadmapAnswers(answers);

        // Check for an existing guest roadmap
        const pendingData = getPendingRoadmap();

        if (!editId && pendingData) {
          const { roadmap: existingRoadmap, answers: previousAnswers } =
            pendingData;

          const answersMatch =
            JSON.stringify(answers) === JSON.stringify(previousAnswers);

          if (answersMatch) {
            initializeGuestRoadmap(existingRoadmap, pendingData.localId);
            setSaveStatus("guest");
            return;
          }
        }

        // Generate a new roadmap
        console.time("Roadmap Generation");

        const generatedRoadmap = await generateRoadmap(answers);

        console.timeEnd("Roadmap Generation");

        // Validate basic response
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

        // Handle invalid input
        if (generatedRoadmap.status === "invalid_input") {
          setResponseStatus("invalid_input");
          setValidationMessage(generatedRoadmap.message);
          return;
        }

        // Handle ambiguous input
        if (generatedRoadmap.status === "needs_clarification") {
          setResponseStatus("needs_clarification");
          setValidationMessage(generatedRoadmap.message);
          return;
        }

        // Validate successful roadmap
        if (
          !Array.isArray(generatedRoadmap.phases) ||
          generatedRoadmap.phases.length < 3 ||
          generatedRoadmap.phases.length > 7
        ) {
          throw new Error("Invalid roadmap response.");
        }

        // Handle successful roadmap regeneration in edit mode
        if (editId) {
          const normalizedRoadmap = addTaskIds(generatedRoadmap);
          const initialProgress = createInitialProgress();

          if (editId === "guest") {
            const pendingData = getPendingRoadmap();

            if (!pendingData) {
              throw new Error("Pending roadmap not found");
            }

            // Preserve the guest roadmap's local identity
            const localId = pendingData.localId || crypto.randomUUID();

            saveGuestProgress(localId, initialProgress);

            setRoadmap(normalizedRoadmap);
            setLocalRoadmapId(localId);
            setProgress(initialProgress);
            setSavedRoadmapId(null);
            setSaveStatus("guest");

            savePendingRoadmap({
              roadmap: normalizedRoadmap,
              answers,
              localId,
            });

            router.replace("/roadmap");

            setToast({
              type: "success",
              message: "Your roadmap has been updated successfully.",
            });

            return;
          }

          // Update an existing authenticated roadmap
          const {
            data: { user },
            error: authError,
          } = await supabase.auth.getUser();

          if (authError || !user) {
            throw (
              authError || new Error("Please log in to update this roadmap.")
            );
          }

          const { error: updateError } = await supabase
            .from("roadmaps")
            .update({
              title: normalizedRoadmap.title,
              description: normalizedRoadmap.description,
              roadmap_data: normalizedRoadmap,
              input_answers: answers,
              progress: initialProgress,
              last_accessed_at: new Date().toISOString(),
            })
            .eq("id", editId)
            .eq("user_id", user.id)
            .select("id")
            .single();

          if (updateError) throw updateError;

          setRoadmap(normalizedRoadmap);
          setProgress(initialProgress);
          setSavedRoadmapId(editId);
          setSaveStatus("saved");

          router.replace(`/roadmap?id=${editId}`);

          setToast({
            type: "success",
            message: "Your roadmap has been updated successfully.",
          });

          return;
        }

        // Display generated roadmap
        const { normalizedRoadmap, localId, initialProgress } =
          initializeGuestRoadmap(generatedRoadmap);

        // Check authentication and handle saving
        try {
          const {
            data: { session },
            error: sessionError,
          } = await supabase.auth.getSession();

          if (sessionError) {
            throw sessionError;
          }

          if (session) {
            // Verify authenticated user
            const {
              data: { user },
              error: authError,
            } = await supabase.auth.getUser();

            if (authError || !user) {
              throw authError || new Error("Unable to verify user.");
            }

            // Save roadmap for authenticated users
            setSaveStatus("saving");

            const { data: savedRoadmap, error: saveError } = await supabase
              .from("roadmaps")
              .insert({
                user_id: user.id,
                title: normalizedRoadmap.title,
                description: normalizedRoadmap.description,
                roadmap_data: normalizedRoadmap,
                input_answers: answers,
                progress: initialProgress,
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

            removePendingRoadmap();
          } else {
            // Store roadmap temporarily for guest users
            savePendingRoadmap({
              roadmap: normalizedRoadmap,
              answers,
              localId,
            });

            setSaveStatus("guest");
          }
        } catch (saveError) {
          console.error("Roadmap saving failed:", saveError);
          setSaveStatus("failed");

          setToast({
            type: "error",
            message: "We couldn't save your roadmap. Please try again.",
          });

          // Preserve roadmap if saving fails
          savePendingRoadmap({
            roadmap: normalizedRoadmap,
            answers,
            localId,
          });
        }
      } catch (err) {
        console.error("Roadmap generation failed:", err);
        setError(err.message || "Failed to generate your roadmap.");
      } finally {
        setLoading(false);
      }
    }

    createRoadmap();
  }, [roadmapId, editId, retryCount, hasGenerated, supabase, router]);
}
