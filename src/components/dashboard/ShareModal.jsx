"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaTelegramPlane,
  FaCopy,
  FaCheck,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdSms, MdShare } from "react-icons/md";

export default function ShareModal({
  isOpen,
  onClose,
  onEnable,
  onDisable,
  title,
  url,
  isUpdating,
  isPublic,
}) {
  const modalRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setCopied(false);
    setCopyError("");
  }, [url]);

  const encodedURL = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || "My Roadmap");

  const platforms = [
    ...(typeof navigator !== "undefined" && navigator.share
      ? [
          {
            name: "Device Share",
            icon: <MdShare />,
            action: async () => {
              try {
                await navigator.share({
                  title: title || "My Roadmap",
                  text: "Check out my roadmap on RoadmapAI!",
                  url,
                });
              } catch (error) {
                if (error.name !== "AbortError") {
                  console.error("Device sharing failed:", error);
                }
              }
            },
          },
        ]
      : []),
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      url: `https://api.whatsapp.com/send?text=${encodedTitle}%20-%20${encodedURL}`,
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedURL}`,
    },
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedURL}`,
    },
    {
      name: "Twitter",
      icon: <FaXTwitter />,
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}%20${encodedURL}`,
    },
    {
      name: "Telegram",
      icon: <FaTelegramPlane />,
      url: `https://t.me/share/url?url=${encodedURL}&text=${encodedTitle}`,
    },
    {
      name: "Email",
      icon: <MdEmail />,
      url: `mailto:?subject=${encodedTitle}&body=Check out my roadmap on RoadmapAI:%0A${encodedURL}`,
    },
    {
      name: "SMS",
      icon: <MdSms />,
      url: `sms:?body=${encodedTitle}%20-%20${encodedURL}`,
    },
  ];

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Lock background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Copy public link
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setCopyError("");

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy link failed:", error);
      setCopyError("Unable to copy the link. Please try again.");
    }
  }

  // Close when clicking outside
  function handleBackdropClick(event) {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      onClose();
    }
  }

  if (!isMounted || !isOpen) return null;

  return createPortal(
    <div
      className="share-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/65 px-4 py-6 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
        className="share-modal-content max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <h2
            id="share-modal-title"
            className="text-lg font-semibold text-foreground"
          >
            Share your roadmap
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            ✕
          </button>
        </div>

       

        {/* Sharing status and link */}
        <div className="mt-6 rounded-xl border border-border bg-foreground/[0.02] p-4">
        {/* <div className="mt-6"> */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              {isPublic ? "YOUR PUBLIC LINK" : "SHARING STATUS"}
            </span>

            <span
              className={`flex items-center gap-1.5 text-xs ${
                isPublic ? "text-green-500" : "text-muted-foreground"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPublic ? "bg-green-500" : "bg-muted-foreground"
                }`}
              />
              {isPublic ? "Public" : "Private"}
            </span>
          </div>

          {isPublic ? (
            <div className="mt-3 flex min-w-0 items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {title?.length > 40 ? `${title.slice(0, 40)}...` : title}
                </p>

                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {url}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Link copied" : "Copy link"}
                title={copied ? "Copied!" : "Copy link"}
                className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-all duration-200 ${
                  copied
                    ? "scale-105 border-green-500/30 bg-green-500/10 text-green-500"
                    : "border-border bg-foreground/[0.03] text-muted-foreground hover:scale-105 hover:border-accent hover:bg-accent/10 hover:text-accent active:scale-95"
                }`}
              >
                {copied ? (
                  <FaCheck className="animate-copy-success text-sm" />
                ) : (
                  <FaCopy className="text-sm" />
                )}
              </button>
            </div>
          ) : (
           <div className="mt-5 flex items-start gap-3">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mt-0.5 shrink-0 text-accent"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>

  <div>
    <p className="text-sm font-medium text-foreground">
      Your roadmap is private
    </p>

    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
      Only you can access it. Enable public access when you're ready
      to share it with others.
    </p>
  </div>
</div>
          )}

          {copyError && (
            <p role="alert" className="mt-2 text-xs text-red-400">
              {copyError}
            </p>
          )}
        </div>

        {/* Social platforms */}
        {isPublic && (
          <div className="mt-6">
            <h3 className="text-sm font-medium text-foreground">Share via</h3>

            <div className="mt-4 grid grid-cols-4  gap-y-5">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col items-center gap-2"
                >
                  {platform.url ? (
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Share via ${platform.name}`}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-foreground/[0.03] text-xl text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
                    >
                      {platform.icon}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={platform.action}
                      aria-label={`Share via ${platform.name}`}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-foreground/[0.03] text-xl text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
                    >
                      {platform.icon}
                    </button>
                  )}

                  <span className="text-[11px] text-muted-foreground">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Disable public access */}
        <div className="mt-7 border-t border-border pt-5">
          {isPublic ? (
            <>
              <button
                type="button"
                onClick={onDisable}
                disabled={isUpdating}
                className="text-sm font-medium text-red-400 transition-colors hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUpdating ? "Updating..." : "Disable public access"}
              </button>

              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Turning this off will prevent anyone from accessing your roadmap
                through the shared link.
              </p>
            </>
          ) : (
            <button
              type="button"
              onClick={onEnable}
              disabled={isUpdating}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-accent/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-accent/25 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUpdating ? "Enabling..." : "Enable public access"}
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
