"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuArrowRight } from "react-icons/lu";
import { CommandGroup, CommandItem } from "@/components/ui/command";
import { QuickNavigationResult } from "@/components/Navbar/classes/QuickNavigationResult";
import { knownChapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";

type Props = {
  targets: QuickNavigationResult[];
  onSelect: (path: string) => void;
};

const ChapterResults: React.FC<Props> = ({ targets, onSelect }) => {
  const locale = useLocale();
  const t = useTranslations("Navbar.QuickNavigation");

  return (
    <CommandGroup heading={t("Header")}>
      {targets.map((target) => {
        const { name, detail } = knownChapterTitle(target.chapter, locale);
        return (
          <CommandItem
            key={target.path}
            value={`quick-nav-${target.path}`}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3 data-[selected=true]:bg-primary/10"
            onSelect={() => onSelect(target.path)}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
              <LuArrowRight size={18} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-bold text-foreground">
                {target.chapter}
                {target.verse !== null && `:${target.verse}`} {name}
              </span>
              <span className="text-xs text-muted-foreground">
                {detail && `${detail} · `}
                {t("MobileSearchModal.PressEnterToNavigateDirectly")}
              </span>
            </div>
          </CommandItem>
        );
      })}
    </CommandGroup>
  );
};

export default ChapterResults;
