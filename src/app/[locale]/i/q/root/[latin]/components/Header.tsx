"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import { useTranslations } from "next-intl";
import { BarChart2 } from "lucide-react";
import { RootUpToQuran } from "@/classes/Islam/Quran/Root/UpToQuran";

type Props = {
  root: RootUpToQuran;
  actions?: React.ReactNode;
};

const Header: React.FC<Props> = observer(({ root, actions }) => {
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Header");
  const it = useTranslations("Terms.Islam.Quran.Root");
  const occurrences = root.words.length;
  const arabicFont = usePreferences().arabicFont.font;

  const letters = [...root.text.replace(/\s/g, "")];

  return (
    <header
      className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6 rounded-3xl border border-border/60 bg-card/60 p-6 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:p-8"
    >
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex gap-1.5" dir="rtl">
          {letters.map((letter, i) => (
            <span
              key={i}
              className={`flex h-14 w-12 items-center justify-center rounded-xl border border-border/60 bg-background/70 text-3xl sm:h-16 sm:w-14 sm:text-4xl md:h-20 md:w-16 md:text-5xl ${arabicFont.className}`}
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {it("this")}
          </span>
          <h1 className="font-mono text-2xl tracking-wider md:text-3xl">
            {root.latin}
          </h1>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <BarChart2
              size={14}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <span className="font-semibold tabular-nums text-foreground">
              {occurrences}
            </span>
            {t("Occurrences")}
          </span>
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 justify-start md:justify-end">
          {actions}
        </div>
      )}
    </header>
  );
});

export default Header;
