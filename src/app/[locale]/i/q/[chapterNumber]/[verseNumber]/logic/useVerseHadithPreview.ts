"use client";

import { useEffect, useState } from "react";
import { THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { HadithViewPreferences } from "@/configuration/UserPreferences/Islam/Hadith/HadithViewPreferences";

export const VERSE_HADITH_PREVIEW_SIZE = 3;

export type VerseHadithPreview = TPaged<THadithListItem>;

export const useVerseHadithPreview = (
  chapter: number,
  verse: number,
): VerseHadithPreview | null => {
  const [preview, setPreview] = useState<VerseHadithPreview | null>(null);

  useEffect(() => HadithViewPreferences.getInstance().hydrate(), []);

  useEffect(() => {
    let isActive = true;

    BackendApi.HadithArabicOnlyController.quranVerseHadiths(
      chapter,
      verse,
      1,
      VERSE_HADITH_PREVIEW_SIZE,
    ).then((response) => {
      if (isActive && response.ok) setPreview(response.data);
    });

    return () => {
      isActive = false;
    };
  }, [chapter, verse]);

  return preview;
};
