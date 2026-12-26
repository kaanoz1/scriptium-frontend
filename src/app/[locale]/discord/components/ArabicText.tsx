"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";

export const ArabicName: React.FC<{ children: string }> = observer(({ children }) => (
  <bdi lang="ar" className={usePreferences().arabicFont.font.className}>
    {children}
  </bdi>
));

export const ArabicVerse: React.FC<{ children: string }> = observer(({ children }) => {
  const { arabicFont, quranView } = usePreferences();

  return (
    <p
      dir="rtl"
      lang="ar"
      className={`leading-[2.1] wrap-break-word ${arabicFont.font.className}`}
      style={{ fontSize: `${quranView.fontSize}px` }}
    >
      {children}
    </p>
  );
});
