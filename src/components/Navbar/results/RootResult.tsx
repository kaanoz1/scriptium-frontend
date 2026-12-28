"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import ResultItem from "@/components/Navbar/results/ResultItem";
import { usePreferences } from "@/context/PreferencesContext";
import { TRootWithWordCount } from "@/dto/Islam/Quran/Root/WithWordCount";
import { cn } from "@/lib/utils";

type Props = {
  root: TRootWithWordCount;
  onSelect: (path: string) => void;
};

const RootResult: React.FC<Props> = observer(({ root, onSelect }) => {
  const t = useTranslations("Navbar.Search");
  const { arabicFont } = usePreferences();

  return (
    <ResultItem
      value={`root-${root.latin}`}
      onSelect={() => onSelect(`i/q/root/${encodeURIComponent(root.latin)}`)}
      className="flex items-center gap-3"
    >
      <span lang="ar" className={cn("text-xl leading-none", arabicFont.font.className)}>
        {root.text}
      </span>
      <span className="text-xs text-muted-foreground">{root.latin}</span>
      <span className="ml-auto text-xs tabular-nums text-muted-foreground">
        {t("Occurrences", { count: root.occurrences })}
      </span>
    </ResultItem>
  );
});

export default RootResult;
