"use client";

import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { BookOpenText, Languages, Lock } from "lucide-react";
import { LuScrollText } from "react-icons/lu";
import { Tabs as TabsPrimitive } from "radix-ui";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { VerseTranslationComplete } from "@/classes/Islam/Quran/VerseTranslation/Complete";
import { QuranTranslationPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranTranslationPreferences";
import VerseHadithTab from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseHadithTab";
import { useVerseHadiths } from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/useVerseHadiths";
import { cn } from "@/lib/utils";

type Props = {
  chapter: number;
  verse: number;
  translationOfVerse: Array<VerseTranslationComplete>;
};

type Tab = "translations" | "hadith";

const tabClassName =
  "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm sm:px-3 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm";

const CountChip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="rounded-full bg-muted px-1.5 py-px font-mono text-[10px] tabular-nums text-muted-foreground">
    {children}
  </span>
);

const VerseTranslationTable: React.FC<Props> = observer(
  ({ chapter, verse, translationOfVerse }) => {
    const t = useTranslations(
      "Pages.Islam.Quran.Chapter.Verse.Components.VerseTranslationTable",
    );
    const locale = useLocale();
    const preferences = QuranTranslationPreferences.getInstance();
    const hadiths = useVerseHadiths(chapter, verse);

    const [isSticky, setIsSticky] = useState(true);
    const [tab, setTab] = useState<Tab>("translations");

    const allTranslations = preferences.allTranslations;
    const preferredTranslations = preferences.preferredTranslations;

    const preferredIds = preferredTranslations.map((pref) => pref.id);

    const sortedTranslations = [...allTranslations].sort((a, b) => {
      const indexA = preferredIds.indexOf(a.id);
      const indexB = preferredIds.indexOf(b.id);

      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return 0;
    });

    const translationsShown = sortedTranslations.map((trans) => {
      const found = translationOfVerse.find(
        (tv) => tv.translation.id === trans.id,
      );
      return {
        meta: trans,
        content: found,
        isPreferred: preferredIds.includes(trans.id),
      };
    });

    const hadithCount =
      hadiths.status === "ready"
        ? `${hadiths.totalCount.toLocaleString(locale)}${hadiths.totalIsLowerBound ? "+" : ""}`
        : null;

    return (
      <TabsPrimitive.Root
        value={tab}
        onValueChange={(value) => setTab(value as Tab)}
        className={cn(
          "group rounded-2xl border border-border/60 bg-card/70 text-card-foreground backdrop-blur-sm flex flex-col transition-all duration-300",
          isSticky &&
            "xl:sticky xl:top-[calc(var(--navbar-offset,5rem)+6rem)] xl:max-h-[calc(100vh-12rem)] overflow-hidden",
        )}
      >
        <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-muted/30 px-3 py-2.5">
          <TabsPrimitive.List
            aria-label={t("ResourceTabs")}
            className="flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl bg-muted/60 p-1"
          >
            <TabsPrimitive.Trigger value="translations" className={tabClassName}>
              <Languages size={15} className="hidden text-emerald-600 sm:block dark:text-emerald-400" />
              {t("Translations")}
              <CountChip>{translationsShown.length.toLocaleString(locale)}</CountChip>
            </TabsPrimitive.Trigger>

            <Tooltip>
              <TooltipTrigger asChild>
                {/* A disabled button gets no pointer events, so the tooltip hangs on this wrapper. */}
                <span tabIndex={0} className="inline-flex shrink-0 cursor-not-allowed rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
                  <TabsPrimitive.Trigger
                    value="tafsir"
                    disabled
                    className={cn(tabClassName, "pointer-events-none opacity-60")}
                  >
                    <BookOpenText size={15} className="hidden sm:block" />
                    {t("Tafsir")}
                    <Lock size={12} aria-hidden />
                  </TabsPrimitive.Trigger>
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[220px] text-center">
                <p>{t("TafsirComingSoon")}</p>
              </TooltipContent>
            </Tooltip>

            <TabsPrimitive.Trigger value="hadith" className={tabClassName}>
              <LuScrollText size={15} className="hidden text-amber-600 sm:block dark:text-amber-400" />
              {t("Hadith")}
              {hadithCount !== null && <CountChip>{hadithCount}</CountChip>}
            </TabsPrimitive.Trigger>
          </TabsPrimitive.List>

          <div className="hidden shrink-0 items-center opacity-0 transition-opacity group-hover:opacity-100 xl:flex">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer">
                  <Switch
                    checked={isSticky}
                    onCheckedChange={setIsSticky}
                    aria-label="Toggle sticky mode"
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[200px] text-center">
                <p>
                  {t("StickyToggleInfo") ||
                    "Toggle to pin this table to the screen and scroll its contents independently."}
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <TabsPrimitive.Content
          value="translations"
          className={cn("outline-none", isSticky && "overflow-y-auto")}
        >
          {translationsShown.length === 0 ? (
            <div className="m-5 flex h-32 items-center justify-center rounded-xl border border-dashed bg-muted/30 text-sm text-muted-foreground">
              {t("NoActiveTranslationsSelected") || "No translations available."}
            </div>
          ) : (
            <div className="flex flex-col divide-y">
              {translationsShown.map(({ meta, content, isPreferred }) => {
                const authorsNamedConcatenated = meta.authors
                  .map((a) => a.name)
                  .filter((a) => a != meta.name)
                  .join(", ");

                return (
                  <div
                    key={meta.id}
                    className={`p-5 transition-colors hover:bg-muted/50 ${isPreferred ? "" : "opacity-80 bg-muted/10"}`}
                  >
                    <header className="mb-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          isPreferred
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {meta.name}
                      </span>
                      <span className="text-xs font-medium italic text-muted-foreground">
                        {authorsNamedConcatenated}
                      </span>
                    </header>

                    <main className="text-base leading-relaxed text-foreground/90">
                      {content?.text ? (
                        <p>{content.text}</p>
                      ) : (
                        <span className="italic text-muted-foreground/60">
                          {t("VerseBoxTranslation.NoProvidedTranslation") ||
                            "No translation provided."}
                        </span>
                      )}
                    </main>
                  </div>
                );
              })}
            </div>
          )}
        </TabsPrimitive.Content>

        <TabsPrimitive.Content
          value="hadith"
          className={cn("outline-none", isSticky && "overflow-y-auto")}
        >
          <VerseHadithTab chapter={chapter} verse={verse} hadiths={hadiths} />
        </TabsPrimitive.Content>
      </TabsPrimitive.Root>
    );
  },
);

export default VerseTranslationTable;
