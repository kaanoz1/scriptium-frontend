"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import {
  PinnedColumnResolver,
  VerseReadingColumn,
} from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/PinnedColumnResolver";

export type PinnedVerseColumn = {
  verseTextRef: RefObject<HTMLDivElement | null>;
  translationRef: RefObject<HTMLDivElement | null>;
  pinnedColumn: VerseReadingColumn | null;
};

const resolver = new PinnedColumnResolver();

export const usePinnedVerseColumn = (isEnabled: boolean): PinnedVerseColumn => {
  const verseTextRef = useRef<HTMLDivElement | null>(null);
  const translationRef = useRef<HTMLDivElement | null>(null);
  const [measuredColumn, setMeasuredColumn] =
    useState<VerseReadingColumn | null>(null);

  useEffect(() => {
    const verseText = verseTextRef.current;
    const translation = translationRef.current;

    if (!isEnabled || !verseText || !translation) return;

    const observer = new ResizeObserver(() =>
      setMeasuredColumn(
        resolver.resolve({
          [VerseReadingColumn.VerseText]: verseText.offsetHeight,
          [VerseReadingColumn.Translation]: translation.offsetHeight,
        }),
      ),
    );

    observer.observe(verseText);
    observer.observe(translation);

    return () => observer.disconnect();
  }, [isEnabled]);

  return {
    verseTextRef,
    translationRef,
    pinnedColumn: isEnabled ? measuredColumn : null,
  };
};
