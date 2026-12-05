"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuRotateCw, LuTriangleAlert } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { ERROR_TONES } from "@/util/components/Error/errorTones";

type SectionErrorProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  onRetry?: () => void;
  className?: string;
};

const tone = ERROR_TONES.red;

const SectionError: React.FC<SectionErrorProps> = ({
  title,
  description,
  onRetry,
  className,
}) => {
  const t = useTranslations("Util.Components.Error");

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between",
        tone.surface,
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("rounded-xl p-2", tone.icon)}>
          <LuTriangleAlert size={18} />
        </div>
        <div>
          <p className="font-semibold">{title ?? t("Section.Title")}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {description ?? t("Section.Description")}
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-border/70 bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30"
        >
          <LuRotateCw size={14} /> {t("Actions.Retry")}
        </button>
      )}
    </div>
  );
};

export default SectionError;
