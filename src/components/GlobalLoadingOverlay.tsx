"use client";

import { useIsLoading } from "@/context/LoadingContext";

export default function GlobalLoadingOverlay() {
  if (!useIsLoading()) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-0.5 overflow-hidden bg-foreground/10"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="h-full w-full origin-left animate-loading-bar bg-emerald-500" />
    </div>
  );
}
