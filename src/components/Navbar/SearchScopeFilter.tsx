"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { LuCheck } from "react-icons/lu";
import { keepEnter } from "@/components/Navbar/keepEnter";
import { SEARCH_SCOPES } from "@/configuration/UserPreferences/Search/SearchPreferences";
import { usePreferences } from "@/context/PreferencesContext";
import { cn } from "@/lib/utils";

const SearchScopeFilter: React.FC = observer(() => {
  const t = useTranslations("Navbar.Search.Scopes");
  const { search } = usePreferences();

  return (
    <div
      role="group"
      aria-label={t("Label")}
      onKeyDown={keepEnter}
      className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border/60 px-3 py-2"
    >
      {SEARCH_SCOPES.map((scope) => {
        const isSelected = search.includes(scope);
        return (
          <button
            key={scope}
            type="button"
            aria-pressed={isSelected}
            onClick={() => search.toggleScope(scope)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] transition-colors",
              isSelected
                ? "border-foreground/30 bg-muted font-medium text-foreground"
                : "border-border/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
            )}
          >
            {isSelected && <LuCheck size={13} aria-hidden />}
            {t(scope)}
          </button>
        );
      })}
    </div>
  );
});

export default SearchScopeFilter;
