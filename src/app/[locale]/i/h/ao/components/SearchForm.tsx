"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ArabicInput from "@/components/ArabicInput";
import SearchButton from "@/app/[locale]/i/h/ao/components/SearchButton";
import { THadithSearchMode } from "@/dto/Islam/Hadith/ArabicOnly";
import { useLoadingRouter } from "@/context/LoadingContext";
import { cn } from "@/lib/utils";

const MIN_QUERY_LENGTH = 2;
const MODES: THadithSearchMode[] = ["Smart", "Exact", "Phrase"];

type Props = {
  initialQuery?: string;
  initialMode?: THadithSearchMode;
  keep?: Record<string, string>;
  compact?: boolean;
  placeholder?: string;
};

const SearchForm: React.FC<Props> = ({
  initialQuery = "",
  initialMode = "Smart",
  keep = {},
  compact,
  placeholder,
}) => {
  const router = useLoadingRouter();
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Search");
  const [query, setQuery] = useState(initialQuery);
  const [mode, setMode] = useState<THadithSearchMode>(initialMode);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q.length < MIN_QUERY_LENGTH) return;
    const params = new URLSearchParams({ ...keep, q });
    if (mode !== "Smart") params.set("mode", mode);
    router.push(`/${locale}/i/h/ao/search?${params.toString()}`);
  };

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-3" role="search">
      <ArabicInput
        value={query}
        onChange={setQuery}
        placeholder={placeholder ?? t("Placeholder")}
        label={placeholder ?? t("Title")}
      >
        <SearchButton />
      </ArabicInput>
      {!compact && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-sm" role="radiogroup" aria-label={t("Mode")}>
          <span className="text-muted-foreground">{t("Mode")}</span>
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              title={t(`Modes.${m}.Description`)}
              className={cn(
                "py-1 transition-colors",
                mode === m
                  ? "font-medium text-foreground underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(`Modes.${m}.Title`)}
            </button>
          ))}
        </div>
      )}
    </form>
  );
};

export default SearchForm;
