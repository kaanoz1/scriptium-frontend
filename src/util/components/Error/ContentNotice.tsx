"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import {
  CONTENT_NOTICES,
  ContentNoticeKind,
} from "@/util/components/Error/contentNotices";
import { ERROR_TONES } from "@/util/components/Error/errorTones";

type ContentNoticeProps = {
  kind: ContentNoticeKind;
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
};

const ContentNotice: React.FC<ContentNoticeProps> = ({
  kind,
  title,
  description,
  className,
}) => {
  const t = useTranslations("Util.Components.Error.Notices");
  const notice = CONTENT_NOTICES[kind];
  const tone = ERROR_TONES[notice.tone];
  const Icon = notice.icon;

  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-3.5",
        tone.surface,
        className,
      )}
    >
      <div className={cn("rounded-lg p-1.5", tone.icon)}>
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold">
          {title ?? t(`${notice.messages}.Title`)}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {description ?? t(`${notice.messages}.Description`)}
        </p>
      </div>
    </div>
  );
};

export default ContentNotice;
