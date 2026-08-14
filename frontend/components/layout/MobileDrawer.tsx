"use client";

import { useEffect, useId, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "bottom";
  children: React.ReactNode;
};

export function MobileDrawer({ open, onClose, title, side = "left", children }: Props) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const panelClass =
    side === "bottom"
      ? "fixed inset-x-0 bottom-0 z-50 max-h-[min(85dvh,640px)] overflow-y-auto rounded-t-lg border-t border-rule bg-paper shadow-none outline-none"
      : "fixed inset-y-0 left-0 z-50 flex w-[min(100vw,320px)] flex-col border-r border-rule bg-paper outline-none";

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button
        type="button"
        aria-label="Close menu"
        className="absolute inset-0 bg-ink/30"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={panelClass}
        style={{
          paddingTop: side === "left" ? "env(safe-area-inset-top)" : undefined,
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="flex items-center justify-between border-b border-rule px-4 py-3">
          <p id={titleId} className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
            {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="touch-target font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2"
          >
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">{children}</div>
      </div>
    </div>
  );
}
