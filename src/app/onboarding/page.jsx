"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import OnboardingProgress from "@/components/onboarding/OnboardingProgress";
import OnboardingNavigation from "@/components/onboarding/OnboardingNavigation";

import GoalStep from "@/components/onboarding/GoalStep";
import CurrentStatusStep from "@/components/onboarding/CurrentStatusStep";
import ExperienceStep from "@/components/onboarding/ExperienceStep";
import DesiredOutcomeStep from "@/components/onboarding/DesiredOutcomeStep";
import TimeAvailabilityStep from "@/components/onboarding/TimeAvailabilityStep";
import TimelineStep from "@/components/onboarding/TimelineStep";
import AdditionalContextStep from "@/components/onboarding/AdditionalContextStep";

const TOTAL_STEPS = 7;

const INITIAL_ANSWERS = {
  goal: "",
  currentSituation: "",
  experience: "",
  desiredOutcome: "",
  timeAvailable: "",
  timeline: "",
  additionalContext: "",
};

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [editId, setEditId] = useState(null);
  const [loadingAnswers, setLoadingAnswers] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Load existing answers when editing a roadmap.
  useEffect(() => {
    async function loadAnswers() {
      try {
        const params = new URLSearchParams(window.location.search);
        const edit = params.get("edit");

        if (!edit) {
          setLoadingAnswers(false);
          return;
        }
        setLoadingAnswers(true);
        setEditId(edit);

        let existingAnswers = null;

        // 1. Try the current roadmap answers from localStorage first.
        const storedAnswers = localStorage.getItem("roadmapAnswers");

        if (storedAnswers) {
          try {
            const parsedAnswers = JSON.parse(storedAnswers);

            const hasValidAnswerFields =
              parsedAnswers &&
              typeof parsedAnswers === "object" &&
              !Array.isArray(parsedAnswers) &&
              Object.keys(INITIAL_ANSWERS).some((field) =>
                Object.prototype.hasOwnProperty.call(parsedAnswers, field),
              );

            if (hasValidAnswerFields) {
              existingAnswers = parsedAnswers;
            }
          } catch (error) {
            console.warn("Could not parse stored roadmap answers:", error);
          }
        }

        // 2. Fall back to the original source if localStorage has no valid answers.
        if (!existingAnswers) {
          if (edit === "guest") {
            const pendingRoadmap = sessionStorage.getItem("pendingRoadmap");

            if (!pendingRoadmap) {
              throw new Error("Could not find your guest roadmap answers.");
            }

            const pendingData = JSON.parse(pendingRoadmap);
            existingAnswers = pendingData.answers;
          } else {
            const {
              data: { user },
              error: authError,
            } = await supabase.auth.getUser();

            if (authError || !user) {
              throw new Error("Please log in to edit your roadmap answers.");
            }

            const { data, error } = await supabase
              .from("roadmaps")
              .select("input_answers")
              .eq("id", edit)
              .eq("user_id", user.id)
              .single();

            if (error) throw error;

            existingAnswers = data.input_answers;
          }
        }

        if (
          !existingAnswers ||
          typeof existingAnswers !== "object" ||
          Array.isArray(existingAnswers)
        ) {
          throw new Error("Unable to retrieve your original answers.");
        }

        setAnswers({
          ...INITIAL_ANSWERS,
          ...existingAnswers,
        });
      } catch (error) {
        console.error("Failed to load onboarding answers:", error);
        setLoadError(error.message || "Unable to load your answers.");
      } finally {
        setLoadingAnswers(false);
      }
    }

    loadAnswers();
  }, [supabase]);

  const updateAnswer = (field, value) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const isCurrentStepValid = () => {
    switch (currentStep) {
      case 1:
        return !!answers.goal.trim();

      case 2:
        return !!answers.currentSituation;

      case 3:
        return !!answers.experience.trim();

      case 4:
        return !!answers.desiredOutcome.trim();

      case 5:
        return !!answers.timeAvailable;

      case 6:
        return !!answers.timeline;

      case 7:
        return true;

      default:
        return false;
    }
  };

  const handleContinue = () => {
    if (!isCurrentStepValid()) return;

    if (currentStep === TOTAL_STEPS) {
      localStorage.setItem("roadmapAnswers", JSON.stringify(answers));

      // Preserve edit context for the roadmap generation flow.
      router.push(
        editId ? `/roadmap?edit=${encodeURIComponent(editId)}` : "/roadmap",
      );

      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <GoalStep
            value={answers.goal}
            onChange={(value) => updateAnswer("goal", value)}
          />
        );

      case 2:
        return (
          <CurrentStatusStep
            value={answers.currentSituation}
            onChange={(value) => updateAnswer("currentSituation", value)}
          />
        );

      case 3:
        return (
          <ExperienceStep
            value={answers.experience}
            onChange={(value) => updateAnswer("experience", value)}
          />
        );

      case 4:
        return (
          <DesiredOutcomeStep
            value={answers.desiredOutcome}
            onChange={(value) => updateAnswer("desiredOutcome", value)}
          />
        );

      case 5:
        return (
          <TimeAvailabilityStep
            value={answers.timeAvailable}
            onChange={(value) => updateAnswer("timeAvailable", value)}
          />
        );

      case 6:
        return (
          <TimelineStep
            value={answers.timeline}
            onChange={(value) => updateAnswer("timeline", value)}
          />
        );

      case 7:
        return (
          <AdditionalContextStep
            value={answers.additionalContext}
            onChange={(value) => updateAnswer("additionalContext", value)}
          />
        );

      default:
        return null;
    }
  };

  if (loadingAnswers) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-xl font-semibold tracking-tight">
            Loading your answers
            <span className="text-accent">.</span>
          </h2>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="flex h-4 w-4 items-center justify-center">
              <span className="loading-check">
                <span className="loading-spinner" />
                <span className="loading-tick">✓</span>
              </span>
            </span>

            <p className="text-sm text-muted">
              Preparing your previous responses...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-md text-center">
          <h2 className="text-xl font-semibold text-foreground">
            Unable to load your answers
          </h2>

          <p className="mt-3 text-sm text-muted">{loadError}</p>

          <button
            onClick={() => router.back()}
            className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-dvh flex-col bg-background px-4 pb-6 pt-24 sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center">
        {editId && (
          <p className="mb-3 text-xs font-medium text-accent sm:mb-4 sm:text-sm">
            Editing your roadmap answers
          </p>
        )}

        <OnboardingProgress
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
        />

        {renderStep()}

        <OnboardingNavigation
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          onBack={handleBack}
          onContinue={handleContinue}
          disabled={!isCurrentStepValid()}
        />
      </div>
    </main>
  );
}
