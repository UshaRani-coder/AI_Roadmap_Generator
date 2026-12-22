"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

import RoadmapHeader from "./RoadmapHeader";
import RoadmapTimeline from "./RoadmapTimeline";
import RoadmapLoading from "./RoadmapLoading";
import RoadmapError from "./RoadmapError";
import RoadmapValidation from "./RoadmapValidation";

import AuthModal from "@/components/auth/AuthModal";
import ConfirmModal from "@/components/ui/ConfirmModal.jsx";
import Toast from "@/components/ui/Toast";

import {
  createInitialProgress,
  calculateOverallProgress,
} from "@/lib/roadmaps/roadmapProgress.js";

import {
  useRoadmapGeneration,
  loadingMessages,
} from "@/hooks/useRoadmapGeneration";

import { useSavedRoadmap } from "@/hooks/useSavedRoadmap";
import { useSaveRoadmap } from "@/hooks/useSaveRoadmap";
import { useRoadmapProgress } from "@/hooks/useRoadmapProgress";
import { useRoadmapRegeneration } from "@/hooks/useRoadmapRegeneration";

export default function RoadmapContent({ roadmapId, editId }) {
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

  const [progress, setProgress] = useState(createInitialProgress);
  const overallProgress = useMemo(
    () => calculateOverallProgress(roadmap || { phases: [] }, progress),
    [roadmap, progress],
  );

  const [localRoadmapId, setLocalRoadmapId] = useState(null);
  const [savedRoadmapId, setSavedRoadmapId] = useState(roadmapId || null);

  const hasGenerated = useRef(false);

  const [roadmapAnswers, setRoadmapAnswers] = useState(null);
  const {
    showRegenerateConfirm,
    setShowRegenerateConfirm,
    isRegenerating,
    handleRegenerateRoadmap,
    handleRegenerateClick,
  } = useRoadmapRegeneration({
    roadmapAnswers,
    savedRoadmapId,
    localRoadmapId,
    supabase,
    setRoadmap,
    setProgress,
    setSaveStatus,
    setToast,
  });

  const router = useRouter();
  const handleSaveRoadmap = useSaveRoadmap({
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
  });

  const { handleToggleTask } = useRoadmapProgress({
    progress,
    setProgress,
    savedRoadmapId,
    localRoadmapId,
    supabase,
    setToast,
  });

  useRoadmapGeneration({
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
  });

  // Rotate loading messages
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [loading]);

  // Load saved roadmap
  useSavedRoadmap({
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
  });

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
    // Keep the current roadmap's answers ready for the onboarding form.
    if (roadmapAnswers) {
      try {
        localStorage.setItem("roadmapAnswers", JSON.stringify(roadmapAnswers));
      } catch (error) {
        console.error("Failed to store roadmap answers:", error);
      }
    }

    if (savedRoadmapId) {
      router.push(`/onboarding?edit=${encodeURIComponent(savedRoadmapId)}`);
      return;
    }

    // Guest roadmap
    router.push("/onboarding?edit=guest");
  }

  // Loading screen
  if (loading) {
    return <RoadmapLoading roadmapId={roadmapId} messageIndex={messageIndex} />;
  }

  // Technical error screen
  if (error) {
    return <RoadmapError error={error} onRetry={handleRetry} />;
  }

  // AI validation screen
  if (validationMessage) {
    return (
      <RoadmapValidation
        responseStatus={responseStatus}
        validationMessage={validationMessage}
        onUpdateAnswers={handleUpdateAnswers}
      />
    );
  }

  // Successful roadmap
  return (
    <main className="min-h-screen bg-background">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <RoadmapHeader
        roadmap={roadmap}
        progress={progress}
        overallProgress={overallProgress}
        onSave={handleSaveRoadmap}
        saveStatus={saveStatus}
        onEditAnswers={handleUpdateAnswers}
        onRegenerate={handleRegenerateClick}
        isRegenerating={isRegenerating}
        roadmapAnswers={roadmapAnswers}
      />
      {roadmap?.phases?.length > 0 && (
        <RoadmapTimeline
          phases={roadmap.phases}
          progress={progress}
          onToggleTask={handleToggleTask}
        />
      )}
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      <ConfirmModal
        isOpen={showRegenerateConfirm}
        onClose={() => setShowRegenerateConfirm(false)}
        onConfirm={handleRegenerateRoadmap}
        title="Regenerate your roadmap?"
        description="We'll create a fresh roadmap using your existing onboarding answers. Your current roadmap will be replaced, and all completed-task progress will be reset."
        confirmText="Yes, Regenerate"
        cancelText="Cancel"
        isLoading={isRegenerating}
      />
    </main>
  );
}
