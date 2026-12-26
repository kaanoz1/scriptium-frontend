"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import { cn } from "@/lib/utils";

type Props = {
  translation: TranslationComplete;
  text?: string;
  isPreferred: boolean;
  controls?: React.ReactNode;
  areControlsRevealed: boolean;
  onTap: (id: number) => void;
};

const TranslationRow: React.FC<Props> = ({
  translation,
  text,
  isPreferred,
  controls,
  areControlsRevealed,
  onTap,
}) => {
  const t = useTranslations(
    "Pages.Islam.Quran.Chapter.Verse.Components.VerseTranslationTable",
  );
  const locale = useLocale();
  const authors = translation.authors
    .map((a) => a.name)
    .filter((name) => name !== translation.name)
    .join(", ");

  return (
    <div
      lang={translation.language.code}
      onClick={() => onTap(translation.id)}
      className={cn(
        "group/translation p-5 transition-colors hover:bg-muted/50",
        !isPreferred && "bg-muted/10 opacity-80",
      )}
    >
      <header className="mb-3 flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
              isPreferred
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "bg-secondary text-secondary-foreground",
            )}
          >
            {translation.name}
          </span>
          <span className="text-xs font-medium italic text-muted-foreground">
            {authors}
          </span>
        </div>
        {controls && (
          <div
            lang={locale}
            className={cn(
              "-my-1 flex shrink-0 items-center gap-1 transition-opacity",
              "group-hover/translation:pointer-events-auto group-hover/translation:opacity-100 has-focus-visible:pointer-events-auto has-focus-visible:opacity-100",
              areControlsRevealed ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {controls}
          </div>
        )}
      </header>

      <div dir="auto" className="text-base leading-relaxed text-foreground/90">
        {text ? (
          <p>{text}</p>
        ) : (
          <span lang={locale} className="italic text-muted-foreground/60">
            {t("NoProvidedTranslation")}
          </span>
        )}
      </div>
    </div>
  );
};

export default TranslationRow;
