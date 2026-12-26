"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { instrumentSerif } from "@/fonts";
import PageBackdrop from "@/components/Page/PageBackdrop";

export type ErrorTemplateProps = {
  icon: React.ReactNode;
  title: React.ReactNode;
  children: React.ReactNode;
  colors: {
    text: string;
    glow: string;
  };
  fullPage?: boolean;
};

const ErrorTemplate: React.FC<ErrorTemplateProps> = ({
  icon,
  title,
  children,
  colors,
  fullPage = true,
}) => {
  return (
    <div
      className={cn(
        "relative isolate flex w-full flex-col items-center justify-center overflow-hidden px-6 text-center",
        fullPage ? "min-h-[calc(100vh-150px)] py-16" : "h-full min-h-100 py-12",
      )}
    >
      <PageBackdrop className="h-full" />
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[110px] dark:opacity-20 ${colors.glow}`}
      />

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex w-full max-w-xl flex-col items-center gap-6">
        <div className="relative">
          <span className="absolute inset-0 rotate-45 rounded-3xl border border-border/70" />
          <div
            className={`relative flex h-24 w-24 items-center justify-center rounded-3xl border border-border/70 bg-background/80 backdrop-blur ${colors.text}`}
          >
            {icon}
          </div>
        </div>

        <h1
          className={cn(
            instrumentSerif.className,
            "tracking-tight",
            fullPage ? "text-5xl sm:text-6xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </h1>

        <div
          className="flex flex-col items-center space-y-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default ErrorTemplate;
