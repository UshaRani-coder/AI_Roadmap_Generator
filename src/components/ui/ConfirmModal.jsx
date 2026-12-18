"use client";

import { useRef } from "react";
import Modal from "./Modal";

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
}) {
  const cancelButtonRef = useRef(null);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      initialFocusRef={cancelButtonRef}
      closeOnBackdrop
      closeOnEscape
      isLoading={isLoading}
      overlayClassName="bg-black/60 backdrop-blur-sm"
      contentClassName="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
      labelledBy="confirm-modal-title"
      describedBy="confirm-modal-description"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 7v5h-5" />
          <path d="M4 17v-5h5" />
          <path d="M5.6 9a7 7 0 0 1 11.5-2L20 12" />
          <path d="M4 12l2.9 5a7 7 0 0 0 11.5-2" />
        </svg>
      </div>

      <h2
        id="confirm-modal-title"
        className="mt-5 text-xl font-semibold text-foreground"
      >
        {title}
      </h2>

      <p
        id="confirm-modal-description"
        className="mt-3 text-sm leading-6 text-muted"
      >
        {description}
      </p>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          ref={cancelButtonRef}
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="rounded-xl cursor-pointer border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-accent/5 disabled:opacity-60"
        >
          {cancelText}
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isLoading}
          className="rounded-xl cursor-pointer bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Please wait..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}
