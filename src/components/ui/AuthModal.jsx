"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthModal({ onClose, returnTo = "/dashboard" }) {
  const router = useRouter();

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  function handleNavigation(path) {
    router.push(`${path}?next=${encodeURIComponent(returnTo)}`);
  }
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-prompt-title"
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-5 cursor-pointer rounded-lg p-1.5 text-muted transition-colors hover:bg-background hover:text-foreground"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 15v2" />
            <path d="M6 10V7a6 6 0 0 1 12 0v3" />
            <rect x="4" y="10" width="16" height="11" rx="2" />
          </svg>
        </div>

        <h3
          id="auth-prompt-title"
          className="text-lg font-semibold text-foreground "
        >
          Save your roadmap
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted">
          Create a free account to save your personalized roadmap, track your
          progress, and continue your journey anytime. Your roadmap will be
          waiting for you whenever you return.
        </p>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => handleNavigation("/signup")}
            className="w-full cursor-pointer rounded-lg bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Create an account
          </button>

          <button
            type="button"
            onClick={() => handleNavigation("/login")}
            className="w-full cursor-pointer rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background"
          >
            Already have an account ?{" "}
            <span className="text-accent underline underline-offset-2">
              Sign in
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
