"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { keepEnter } from "@/components/Navbar/keepEnter";
import { usePreferences } from "@/context/PreferencesContext";

const SemanticUnavailable: React.FC = observer(() => {
  const t = useTranslations("Navbar.Search.SemanticUnavailable");
  const { search } = usePreferences();

  return (
    <div onKeyDown={keepEnter} className="flex flex-col items-start gap-3 px-3 py-3 text-sm text-muted-foreground">
      <p className="text-pretty">{t("Text")}</p>
      <button
        type="button"
        onClick={() => (search.methodology = "text")}
        className="inline-flex h-8 items-center rounded-full border border-border/60 px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        {t("UseWordSearch")}
      </button>
    </div>
  );
});

export default SemanticUnavailable;
