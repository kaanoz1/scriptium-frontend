"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuSearch } from "react-icons/lu";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const RootSearchInput: React.FC<Props> = ({ value, onChange }) => {
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Header");

  return (
    <label className="relative block flex-1">
      <LuSearch
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-muted-foreground"
      />
      <input
        className="h-12 w-full rounded-xl border border-border/60 bg-background/80 pl-11 pr-4 text-sm shadow-sm outline-none backdrop-blur transition-all placeholder:text-muted-foreground focus:border-foreground/30 focus:ring-4 focus:ring-foreground/5"
        placeholder={t("SearchPlaceholder")}
        aria-label={t("SearchPlaceholder")}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

export default RootSearchInput;
