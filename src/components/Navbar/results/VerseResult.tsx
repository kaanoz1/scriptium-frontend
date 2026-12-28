"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale } from "next-intl";
import ResultItem from "@/components/Navbar/results/ResultItem";
import Excerpt from "@/components/Navbar/results/Excerpt";
import { usePreferences } from "@/context/PreferencesContext";
import { TTranslationMatch, TVerseMatch } from "@/dto/Islam/Quran/Verse/Match";
import { cn } from "@/lib/utils";
import { chapterName } from "@/util/Islam/Quran/Chapter/chapterName";
import { normalizeSearch } from "@/util/normalizeSearch";

type Props = {
  match: TVerseMatch;
  onSelect: (path: string) => void;
};

const FIRST_LENGTH = 220;
const OTHER_LENGTH = 110;

const NAME_WORD = /\p{L}{4,}/gu;

const isNamedIn = (translationName: string, author: string): boolean => {
  const words = translationName.match(NAME_WORD) ?? [translationName];
  const normalized = normalizeSearch(author);
  return (
    words.every((word) => normalized.includes(normalizeSearch(word))) ||
    normalizeSearch(translationName).includes(normalized)
  );
};

const sourceOf = ({ name, authors }: TTranslationMatch): string =>
  [name, ...authors.filter((author) => !isNamedIn(name, author))].join(" · ");

const VerseResult: React.FC<Props> = observer(({ match, onSelect }) => {
  const locale = useLocale();
  const { arabicFont } = usePreferences();
  const reference = `${match.chapter.sequence}:${match.sequence}`;

  return (
    <ResultItem
      value={`verse-${reference}`}
      onSelect={() => onSelect(`i/q/${match.chapter.sequence}/${match.sequence}`)}
      className="flex flex-col items-stretch gap-2"
    >
      <span className="flex items-baseline gap-2">
        <span className="truncate text-sm font-semibold">{chapterName(match.chapter, locale)}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{reference}</span>
        <span lang="ar" className={cn("ml-auto shrink-0 text-sm text-muted-foreground", arabicFont.font.className)}>
          {match.chapter.name}
        </span>
      </span>

      {match.highlights.length > 0 && (
        <span dir="rtl" lang="ar" className={cn("line-clamp-3 text-lg leading-loose", arabicFont.font.className)}>
          <Excerpt text={match.text} ranges={match.highlights} maxLength={FIRST_LENGTH} />
        </span>
      )}

      {match.translations.map((translation, index) => {
        const isFirst = index === 0;
        return (
          <span key={`${translation.language}-${translation.name}`} className="flex flex-col gap-0.5">
            <span
              lang={translation.language}
              className={cn(
                "leading-relaxed",
                isFirst ? "line-clamp-3 text-sm" : "line-clamp-2 text-[13px] text-foreground/80",
              )}
            >
              <Excerpt
                text={translation.text}
                ranges={translation.highlights}
                maxLength={isFirst ? FIRST_LENGTH : OTHER_LENGTH}
              />
            </span>
            <span className="truncate text-[11px] text-muted-foreground">
              <span className="uppercase">{translation.language}</span> · {sourceOf(translation)}
            </span>
          </span>
        );
      })}
    </ResultItem>
  );
});

export default VerseResult;
