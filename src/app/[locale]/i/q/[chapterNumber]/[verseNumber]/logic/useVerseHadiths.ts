"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { TSerializedResponse } from "@/util/types/SerializedResponse";
import { useRequestFailureToast } from "@/util/components/Error/useRequestFailureToast";

export const VERSE_HADITH_PAGE_SIZE = 10;

export type VerseHadiths = {
  status: "loading" | "ready" | "error";
  items: THadithListItem[];
  totalCount: number;
  totalIsLowerBound: boolean;
  hasMore: boolean;
  isLoadingMore: boolean;
  loadMore: () => void;
  retry: () => void;
};

type State = {
  /** The verse ("chapter:verse") this state belongs to. */
  key: string;
  status: VerseHadiths["status"];
  items: THadithListItem[];
  page: number;
  totalCount: number;
  totalIsLowerBound: boolean;
  isLoadingMore: boolean;
};

const emptyState = (key: string): State => ({
  key,
  status: "loading",
  items: [],
  page: 0,
  totalCount: 0,
  totalIsLowerBound: false,
  isLoadingMore: false,
});

const requestPage = (chapter: number, verse: number, page: number) =>
  BackendApi.HadithArabicOnlyController.quranVerseHadiths(
    chapter,
    verse,
    page,
    VERSE_HADITH_PAGE_SIZE,
  );

/** Merges one page of results into the state of the verse it was requested for. */
const applyPage = (prev: State, key: string, page: number, response: TSerializedResponse<TPaged<THadithListItem>>): State => {
  const base = prev.key === key ? prev : emptyState(key);

  if (!response.ok)
    return page === 1
      ? { ...base, status: "error", isLoadingMore: false }
      : { ...base, isLoadingMore: false };

  const seen = new Set(base.items.map((i) => i.id));
  const items = [...base.items, ...response.data.items.filter((i) => !seen.has(i.id))];
  // A short page is the last one, even when the total was only a lower bound.
  const isLastPage = response.data.items.length < VERSE_HADITH_PAGE_SIZE;

  return {
    ...base,
    status: "ready",
    page,
    items,
    totalCount: isLastPage ? items.length : Math.max(response.data.totalCount, items.length),
    totalIsLowerBound: isLastPage ? false : response.data.totalIsLowerBound,
    isLoadingMore: false,
  };
};

/** Hadiths that cite a verse, fetched a page at a time. */
export const useVerseHadiths = (chapter: number, verse: number): VerseHadiths => {
  const key = `${chapter}:${verse}`;
  const [stored, setStored] = useState<State>(() => emptyState(key));
  // State left over from the previous verse is never shown.
  const state = stored.key === key ? stored : emptyState(key);
  // Responses for a verse that is no longer on screen are dropped.
  const activeKey = useRef(key);
  const [attempt, setAttempt] = useState(0);
  const notifyFailure = useRequestFailureToast();

  useEffect(() => {
    activeKey.current = key;
    requestPage(chapter, verse, 1).then((response) => {
      if (activeKey.current === key) setStored((prev) => applyPage(prev, key, 1, response));
    });
  }, [chapter, verse, key, attempt]);

  const loadMore = useCallback(
    function load() {
      if (state.status !== "ready" || state.isLoadingMore) return;
      const next = state.page + 1;
      setStored({ ...state, isLoadingMore: true });
      requestPage(chapter, verse, next).then((response) => {
        if (activeKey.current !== key) return;
        setStored((prev) => applyPage(prev, key, next, response));
        if (!response.ok) notifyFailure(response.status, load);
      });
    },
    [chapter, verse, key, state, notifyFailure],
  );

  const retry = useCallback(() => {
    setStored(emptyState(key));
    setAttempt((n) => n + 1);
  }, [key]);

  return {
    status: state.status,
    items: state.items,
    totalCount: state.totalCount,
    totalIsLowerBound: state.totalIsLowerBound,
    hasMore: state.status === "ready" && state.items.length < state.totalCount,
    isLoadingMore: state.isLoadingMore,
    loadMore,
    retry,
  };
};
