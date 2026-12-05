"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuFlag, LuShieldAlert } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { ERROR_TONES } from "@/util/components/Error/errorTones";
import { Constants } from "@/util/Constants";

type UnverifiedNoticeProps = {
  description?: React.ReactNode;
  reportSubject?: string;
  className?: string;
};

const tone = ERROR_TONES.orange;

export const UnverifiedBadge: React.FC<{ className?: string }> = ({
  className,
}) => {
  const t = useTranslations("Util.Components.Error.Notices.Unverified");

  return (
    <span
      className={cn(
        "flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
        tone.pill,
        className,
      )}
    >
      <LuShieldAlert size={11} /> {t("Badge")}
    </span>
  );
};

const UnverifiedNotice: React.FC<UnverifiedNoticeProps> = ({
  description,
  reportSubject,
  className,
}) => {
  const t = useTranslations("Util.Components.Error");
  const subject = reportSubject
    ? `?subject=${encodeURIComponent(reportSubject)}`
    : "";

  return (
    <div
      role="note"
      className={cn(
        "flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between",
        tone.surface,
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("rounded-xl p-2", tone.icon)}>
          <LuShieldAlert size={18} />
        </div>
        <div>
          <p className="font-semibold">{t("Notices.Unverified.Title")}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {description ?? t("Notices.Unverified.Description")}
          </p>
        </div>
      </div>
      <a
        href={`mailto:${Constants.ContactEmail}${subject}`}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-border/70 bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30"
      >
        <LuFlag size={14} /> {t("Actions.Report")}
      </a>
    </div>
  );
};

export default UnverifiedNotice;
