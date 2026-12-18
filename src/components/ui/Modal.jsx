"use client";

import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function Modal({
  isOpen,
  onClose,
  children,
  labelledBy,
  describedBy,
  initialFocusRef,
  closeOnBackdrop = false,
  closeOnEscape = true,
  isLoading = false,
  overlayClassName = "",
  contentClassName = "",
}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const isLoadingRef = useRef(isLoading);

  // Always use the latest callbacks and loading state.
  onCloseRef.current = onClose;
  isLoadingRef.current = isLoading;

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const previousActiveElement = document.activeElement;
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusableElements = Array.from(
      dialog.querySelectorAll(FOCUSABLE_SELECTOR),
    );

    const initialElement =
      initialFocusRef?.current || focusableElements[0] || dialog;

    initialElement.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (closeOnEscape && !isLoadingRef.current) {
          event.preventDefault();
          onCloseRef.current?.();
        }

        return;
      }

      if (event.key !== "Tab") return;

      const elements = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR));

      if (elements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;

      if (previousActiveElement?.isConnected) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, closeOnEscape, initialFocusRef]);

  if (!isOpen) return null;

  function handleBackdropClick(event) {
    if (
      closeOnBackdrop &&
      event.target === event.currentTarget &&
      !isLoadingRef.current
    ) {
      onCloseRef.current?.();
    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${overlayClassName}`}
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={contentClassName}
      >
        {children}
      </div>
    </div>
  );
}
