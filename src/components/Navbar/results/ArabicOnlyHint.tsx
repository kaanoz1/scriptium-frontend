"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuKeyboard } from "react-icons/lu";
import { keepEnter } from "@/components/Navbar/keepEnter";

const ArabicOnlyHint: React.FC<{ onOpenKeyboard: () => void }> = ({ onOpenKeyboard }) => {
  const t = useTranslations("Navbar.Search.ArabicOnly");

  return (
    <div onKeyDown={keepEnter} className="flex flex-col items-start gap-3 px-3 py-4 text-sm text-muted-foreground">
      <p className="text-pretty">{t("Text")}</p>
      <button
        type="button"
        onMouseDown={(event) => event.preventDefault()}
        onClick={onOpenKeyboard}
        className="inline-flex h-8 items-center gap-2 rounded-full border border-border/60 px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        <LuKeyboard size={15} aria-hidden />
        {t("OpenKeyboard")}
      </button>
    </div>
  );
};

export default ArabicOnlyHint;
