"use client";

import { useEffect, useState } from "react";
import { FaShareAlt } from "react-icons/fa";
import ShareModal from "./ShareModal";

export default function ShareButton({
  roadmapId,
  title,
  initialIsPublic,
  initialShareId,
  className = "",
}) {
  const [isPublic, setIsPublic] = useState(initialIsPublic);
  const [shareId, setShareId] = useState(initialShareId);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const shareUrl = origin && shareId ? `${origin}/shared/${shareId}` : "";

  async function updateSharing(nextIsPublic) {
    if (isUpdating) return false;

    setIsUpdating(true);
    setError("");

    try {
      const response = await fetch(`/api/roadmaps/${roadmapId}/sharing`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isPublic: nextIsPublic,
        }),
      });

      const contentType = response.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error(`Unexpected server response (${response.status}).`);
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to update sharing settings.");
      }

      setIsPublic(result.isPublic);
      setShareId(result.shareId);

      return true;
    } catch (error) {
      console.error("Sharing update failed:", error);
      setError(error.message || "Something went wrong.");
      return false;
    } finally {
      setIsUpdating(false);
    }
  }

  function handleShare() {
    if (isUpdating) return;

    setShowModal(true);
  }

  async function handleEnableSharing() {
    await updateSharing(true);
  }

  async function handleDisableSharing() {
    await updateSharing(false);
  }

  return (
    <>
      <div className="border-t border-border pt-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  isPublic ? "bg-green-500" : "bg-muted-foreground"
                }`}
              />

              <span className="text-sm font-medium text-foreground">
                {isPublic ? "Public link enabled" : "Private roadmap"}
              </span>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              {isPublic
                ? "Anyone with the link can view this roadmap."
                : "Only you can access this roadmap."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleShare}
            disabled={isUpdating}
            className={`cursor-pointer inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          >
            <FaShareAlt />

            {isUpdating ? "Preparing..." : "Share"}
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs text-red-400">
            {error}
          </p>
        )}
      </div>

      {showModal && (
        <ShareModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onDisable={handleDisableSharing}
          onEnable={handleEnableSharing}
          title={title}
          url={shareUrl}
          isUpdating={isUpdating}
          isPublic={isPublic}
        />
      )}
    </>
  );
}
