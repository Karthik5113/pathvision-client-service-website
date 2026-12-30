"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface AccessibleModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  closeLabel: string;
  maxWidthClass?: string;
  headerContent: ReactNode;
  children: ReactNode;
  footerContent?: ReactNode;
}

export function AccessibleModal({
  open,
  onClose,
  titleId,
  closeLabel,
  maxWidthClass = "max-w-2xl",
  headerContent,
  children,
  footerContent,
}: AccessibleModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActive?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto border border-[#47362D] bg-[#251B16] p-6 sm:p-8`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#47362D] pb-5">
          <div>{headerContent}</div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#47362D] bg-[#2E221C] text-[#CBBBA8] transition-colors hover:border-[#F5EFE6] hover:text-[#F5EFE6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">{children}</div>

        {footerContent && (
          <div className="mt-7 flex flex-col gap-3 border-t border-[#47362D] pt-5 sm:flex-row sm:items-center sm:justify-between">
            {footerContent}
          </div>
        )}
      </div>
    </div>
  );
}
