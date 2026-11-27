"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import RoadmapHeader from "./RoadmapHeader";
import RoadmapTimeline from "./RoadmapTimeline";
import AuthModal from "@/components/ui/AuthModal";
import Toast from "@/components/ui/Toast";
import { generateRoadmap } from "@/lib/generateRoadmap";

const loadingMessages = [
  "Understanding your goals...",
  "Designing your personalized phases...",
  "Organizing milestones and resources...",
];

export default function RoadmapContent({ roadmapId }) {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const [validationMessage, setValidationMessage] = useState(null);
  const [responseStatus, setResponseStatus] = useState(null);

  const [retryCount, setRetryCount] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  const supabase = useMemo(() => createClient(), []);
  const [saveStatus, setSaveStatus] = useState("idle");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const hasGenerated = useRef(false);

  // Rotate loading messages
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [loading]);

  // Generate roadmap
  useEffect(() => {
    if (roadmapId) return;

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

        // Check for an existing guest roadmap
        const pendingRoadmap = sessionStorage.getItem("pendingRoadmap");

        if (pendingRoadmap) {
          const { roadmap: existingRoadmap, answers: previousAnswers } =
            JSON.parse(pendingRoadmap);

          // Compare current answers with previously submitted answers
          const answersMatch =
            JSON.stringify(answers) === JSON.stringify(previousAnswers);

          if (answersMatch) {
            // Restore the existing roadmap instead of generating again
            setRoadmap(existingRoadmap);
            setSaveStatus("guest");
            return;
          }
        }

        // Generate a new roadmap when answers are different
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

        // Display generated roadmap
        setRoadmap(generatedRoadmap);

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

            const { error: saveError } = await supabase
              .from("roadmaps")
              .insert({
                user_id: user.id,
                title: generatedRoadmap.title,
                description: generatedRoadmap.description,
                roadmap_data: generatedRoadmap,
                input_answers: answers,
              });

            if (saveError) {
              throw saveError;
            }

            setSaveStatus("saved");
            setToast({
              type: "success",
              message: "Your roadmap has been saved successfully.",
            });
            sessionStorage.removeItem("pendingRoadmap");
          } else {
            // Store roadmap temporarily for guest users
            sessionStorage.setItem(
              "pendingRoadmap",
              JSON.stringify({
                roadmap: generatedRoadmap,
                answers,
              }),
            );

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
          sessionStorage.setItem(
            "pendingRoadmap",
            JSON.stringify({
              roadmap: generatedRoadmap,
              answers,
            }),
          );
        }
      } catch (err) {
        console.error("Roadmap generation failed:", err);
        setError(err.message || "Failed to generate your roadmap.");
      } finally {
        setLoading(false);
      }
    }

    createRoadmap();
  }, [retryCount]);

  // Load saved roadmap
  useEffect(() => {
    if (!roadmapId) return;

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
          .select("roadmap_data")
          .eq("id", roadmapId)
          .eq("user_id", user.id)
          .single();

        if (fetchError) throw fetchError;

        // Update the last accessed timestamp

        const { error: updateError } = await supabase
          .from("roadmaps")
          .update({ last_accessed_at: new Date().toISOString() })
          .eq("id", roadmapId)
          .eq("user_id", user.id);

        if (updateError) {
          console.error("Failed to update last accessed time:", updateError);
        }

        setRoadmap(data.roadmap_data);
        setSaveStatus("saved");
      } catch (err) {
        console.error("Error loading saved roadmap:", err);
        setError("Unable to load this roadmap. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchRoadmap();
  }, [roadmapId, supabase]);

  // Roadmap saving
  async function handleSaveRoadmap() {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      // Guest user: ask them to sign in
      if (!session) {
        setShowAuthModal(true);
        return;
      }

      // Already saved during roadmap generation
      if (saveStatus === "saved") return;

      // Authenticated user: retry saving if necessary
      setSaveStatus("saving");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw authError || new Error("Unable to verify user.");
      }

      const answers = JSON.parse(localStorage.getItem("roadmapAnswers"));

      const { error: saveError } = await supabase.from("roadmaps").insert({
        user_id: user.id,
        title: roadmap.title,
        description: roadmap.description,
        roadmap_data: roadmap,
        input_answers: answers,
      });

      if (saveError) throw saveError;

      setSaveStatus("saved");
      setToast({
        type: "success",
        message: "Your roadmap has been saved successfully.",
      });
      sessionStorage.removeItem("pendingRoadmap");
    } catch (error) {
      console.error("Roadmap saving failed:", error);
      setSaveStatus("failed");
      setToast({
        type: "error",
        message: "We couldn't save your roadmap. Please try again.",
      });
    }
  }

  // Retry generation
  function handleRetry() {
    hasGenerated.current = false;
    setRoadmap(null);
    setError(null);
    setValidationMessage(null);
    setResponseStatus(null);
    setMessageIndex(0);
    setRetryCount((prev) => prev + 1);
  }

  // Navigate back to onboarding
  function handleUpdateAnswers() {
    window.location.href = "/onboarding";
  }

  // Loading screen
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
            {roadmapId ? "Loading your roadmap" : "Crafting your roadmap"}
            <span className="text-accent">.</span>
          </h2>

          <div
            key={messageIndex}
            className="mt-5 flex items-center justify-center gap-3 animate-loading-message"
          >
            <span className="flex h-4 w-4 items-center justify-center">
              <span className="loading-check">
                <span className="loading-spinner" />
                <span className="loading-tick">✓</span>
              </span>
            </span>

            <p className="text-sm text-muted md:text-md">
              {loadingMessages[messageIndex]}
            </p>
          </div>
        </div>
      </main>
    );
  }

  // Technical error screen
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-md text-center">
          <h2 className="text-xl md:text-2xl font-semibold">
            Something went wrong
          </h2>

          <p className="mt-3 text-sm text-muted md:text-md">{error}</p>

          <button
            onClick={handleRetry}
            className="mt-6 rounded-lg bg-accent px-5 py-2 text-sm text-white cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // AI validation screen
  if (validationMessage) {
    const isInvalidInput = responseStatus === "invalid_input";

    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-md text-center">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
            {isInvalidInput
              ? "Let's clarify your goal"
              : "A little more detail needed"}
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted md:text-md">
            {validationMessage}
          </p>

          <button
            onClick={handleUpdateAnswers}
            className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white cursor-pointer transition hover:opacity-90"
          >
            Update My Answers
          </button>
        </div>
      </main>
    );
  }

  // Successful roadmap
  return (
    <main className="min-h-screen bg-background">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <RoadmapHeader
        roadmap={roadmap}
        onSave={handleSaveRoadmap}
        saveStatus={saveStatus}
      />{" "}
      <RoadmapTimeline phases={roadmap.phases} />
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </main>
  );
}
