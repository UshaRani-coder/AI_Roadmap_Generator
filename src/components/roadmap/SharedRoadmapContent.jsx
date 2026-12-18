"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import RoadmapHeader from "./RoadmapHeader";
import RoadmapTimeline from "./RoadmapTimeline";
import AuthModal from "@/components/auth/AuthModal";
import Toast from "@/components/ui/Toast";

import {
  addTaskIds,
  calculateOverallProgress,
  toggleTaskProgress,
  createInitialProgress,
} from "@/lib/roadmaps/roadmapProgress";

export default function SharedRoadmapContent({ shareId }) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const autoSaveStarted = useRef(false);

  const [roadmap, setRoadmap] = useState(null);
  const [progress, setProgress] = useState({
    completedTasks: [],
    completedPhases: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [saveStatus, setSaveStatus] = useState("idle");

  useEffect(() => {
    let isActive = true;

    async function fetchSharedRoadmap() {
      try {
        const response = await fetch(`/api/shared/${shareId}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "This shared roadmap is unavailable."
              : data.error || "Unable to load this roadmap.",
          );
        }

        if (!data.roadmap_data) {
          throw new Error("This roadmap could not be loaded.");
        }

        const roadmapData = addTaskIds(data.roadmap_data);
        const storageKey = `shared-roadmap-progress-${shareId}`;

        let visitorProgress = {
          completedTasks: [],
          completedPhases: [],
        };

        try {
          const storedProgress = localStorage.getItem(storageKey);

          if (storedProgress) {
            const parsedProgress = JSON.parse(storedProgress);

            visitorProgress = {
              completedTasks: Array.isArray(parsedProgress.completedTasks)
                ? parsedProgress.completedTasks
                : [],
              completedPhases: Array.isArray(parsedProgress.completedPhases)
                ? parsedProgress.completedPhases
                : [],
            };
          }
        } catch {
          // Start with empty progress if stored data is invalid.
        }

        if (!isActive) return;

        setRoadmap({
          ...roadmapData,
          title: data.title || roadmapData.title,
          description: data.description || roadmapData.description,
        });

        setProgress(visitorProgress);
      } catch (err) {
        if (isActive) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchSharedRoadmap();

    return () => {
      isActive = false;
    };
  }, [shareId]);
  useEffect(() => {
    if (!roadmap || loading || error || autoSaveStarted.current) {
      return;
    }

    const params = new URLSearchParams(window.location.search);

    if (params.get("save") !== "1") {
      return;
    }

    autoSaveStarted.current = true;
    handleSaveRoadmap();
  }, [roadmap, loading, error, shareId]);

  // Visitor-specific progress
  function handleToggleTask(taskId) {
    const updatedProgress = toggleTaskProgress(progress, taskId);

    setProgress(updatedProgress);

    try {
      localStorage.setItem(
        `shared-roadmap-progress-${shareId}`,
        JSON.stringify(updatedProgress),
      );
    } catch (error) {
      console.error("Unable to save visitor progress:", error);
    }
  }

  // Save an independent copy to the visitor's account
  async function handleSaveRoadmap() {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      // Guest visitor: ask them to sign in
      if (!session) {
        setShowAuthModal(true);
        return;
      }

      if (saveStatus === "saving" || saveStatus === "saved") return;

      setSaveStatus("saving");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw authError || new Error("Unable to verify user.");
      }

      // Start the visitor's own roadmap with fresh progress
      const initialProgress = createInitialProgress();

      const { data: savedRoadmap, error: saveError } = await supabase
        .from("roadmaps")
        .insert({
          user_id: user.id,
          title: roadmap.title,
          description: roadmap.description,
          roadmap_data: roadmap,
          input_answers: {},
          progress: initialProgress,
        })
        .select("id")
        .single();

      if (saveError) throw saveError;

      setSaveStatus("saved");

      setToast({
        type: "success",
        message: "Roadmap added to your collection successfully.",
      });

      router.replace("/dashboard");
    } catch (error) {
      console.error("Saving shared roadmap failed:", error);

      setSaveStatus("failed");

      setToast({
        type: "error",
        message: "We couldn't save this roadmap. Please try again.",
      });
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="flex flex-col items-center">
          <div className="relative h-10 w-10">
            <span className="loading-spinner" />
          </div>

          <p className="mt-4 text-sm text-muted">Loading shared roadmap...</p>
        </div>
      </main>
    );
  }

  if (error || !roadmap) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-2xl">
            <span>🔒</span>
          </div>

          <h1 className="mt-5 text-xl font-semibold text-foreground">
            Roadmap unavailable
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted">
            {error || "This shared roadmap could not be found."}
          </p>

          <a
            href="/"
            className="mt-6 inline-flex rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent/15"
          >
            Go to RoadmapAI
          </a>
        </div>
      </main>
    );
  }

  const overallProgress = calculateOverallProgress(roadmap, progress);

  return (
    <main className="min-h-screen bg-background">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <RoadmapHeader
        roadmap={roadmap}
        progress={progress}
        overallProgress={overallProgress}
        readOnly={true}
        onSave={handleSaveRoadmap}
        saveStatus={saveStatus}
      />

      <RoadmapTimeline
        phases={roadmap.phases}
        progress={progress}
        onToggleTask={handleToggleTask}
      />
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          returnTo={`/shared/${shareId}?save=1`}
        />
      )}
    </main>
  );
}
