"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuSearch } from "react-icons/lu";
import KeyboardToggle from "@/components/ArabicInput/KeyboardToggle";

type Props = {
  value: string;
  onChange: (value: string) => void;
  panelId: string;
  isPanelOpen: boolean;
  onTogglePanel: () => void;
};

const RootSearchInput: React.FC<Props> = ({ value, onChange, panelId, isPanelOpen, onTogglePanel }) => {
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Header");
  const lt = useTranslations("Pages.Islam.Quran.Root.Components.Letters");

  return (
    <div className="relative min-w-0 flex-1">
      <LuSearch
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-muted-foreground"
      />
      <input
        dir="auto"
        className="h-12 w-full rounded-xl border border-border/60 bg-background/80 pl-11 pr-28 text-base sm:text-sm shadow-sm outline-none backdrop-blur transition-all placeholder:text-muted-foreground focus:border-foreground/30 focus:ring-4 focus:ring-foreground/5"
        placeholder={t("SearchPlaceholder")}
        aria-label={t("SearchPlaceholder")}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <KeyboardToggle
        isOpen={isPanelOpen}
        keyboardId={panelId}
        onToggle={onTogglePanel}
        label={lt("Title")}
        openClassName="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
        className="absolute right-1.5 top-1.5 text-sm font-medium"
      />
    </div>
  );
};

export default RootSearchInput;
