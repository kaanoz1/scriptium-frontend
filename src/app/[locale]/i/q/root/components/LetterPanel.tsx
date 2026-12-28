"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuDelete, LuX } from "react-icons/lu";
import { ARABIC_LETTERS } from "@/app/[locale]/i/q/root/logic/arabicLetters";
import { Locale } from "@/locale/config";

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
};

const ACTION =
  "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40";

const LetterPanel: React.FC<Props> = ({ id, value, onChange, onClose }) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Letters");

  return (
    <div
      id={id}
      role="group"
      aria-label={t("Title")}
      onMouseDown={(event) => event.preventDefault()}
      className="flex flex-col gap-2 rounded-xl border border-border/60 bg-background/95 p-2 shadow-lg backdrop-blur sm:p-3"
    >
      <div dir="rtl" className="grid grid-cols-7 gap-1 sm:gap-1.5 lg:grid-cols-14">
        {ARABIC_LETTERS.map(({ letter, code, name }) => (
          <button
            key={letter}
            type="button"
            onClick={() => onChange(value + letter)}
            aria-label={`${name[locale]} (${letter})`}
            className="flex min-w-0 touch-manipulation flex-col items-center justify-center rounded-lg border border-border/60 bg-card py-1 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 active:bg-emerald-500/20"
          >
            <span className="font-arabic text-xl leading-[1.6]">{letter}</span>
            <span dir="ltr" className="flex items-baseline gap-1 text-[10px] leading-tight text-muted-foreground">
              {name[locale]}
              <span className="font-mono font-semibold text-foreground/70">{code}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 px-1 text-[11px] leading-snug text-muted-foreground">{t("Hint")}</p>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            disabled={value.length === 0}
            onClick={() => onChange(value.slice(0, -1))}
            aria-label={t("Delete")}
            title={t("Delete")}
            className={ACTION}
          >
            <LuDelete size={17} />
          </button>
          <button
            type="button"
            disabled={value.length === 0}
            onClick={() => onChange("")}
            className={ACTION}
          >
            {t("Clear")}
          </button>
          <button type="button" onClick={onClose} aria-label={t("Close")} title={t("Close")} className={ACTION}>
            <LuX size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LetterPanel;
