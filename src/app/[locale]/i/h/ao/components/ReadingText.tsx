"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import { cn } from "@/lib/utils";

type Props = {
  as?: "p" | "span" | "h1" | "h2" | "div";
  scale?: number;
  minSize?: number;
  className?: string;
  children: React.ReactNode;
};

const ReadingText: React.FC<Props> = observer(({ as: Tag = "p", scale = 1, minSize = 14, className, children }) => {
  const prefs = usePreferences().hadithView;
  const fontSize = Math.max(minSize, prefs.fontSize * scale);
  return (
    <Tag dir="rtl" lang="ar" className={cn(usePreferences().arabicFont.font.className, className)} style={{ fontSize }}>
      {children}
    </Tag>
  );
});

export default ReadingText;
