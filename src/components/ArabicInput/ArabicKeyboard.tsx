"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuDelete, LuX } from "react-icons/lu";

const ROWS = ["ضصثقفغعهخحجد", "شسيبلاتنمكطذ", "ئءؤرىةوزظأإآ"].map((row) => [...row]);

const KEY =
  "flex h-11 min-w-0 touch-manipulation items-center justify-center rounded-lg border border-border/60 bg-card transition-colors hover:border-amber-500/40 hover:bg-amber-500/10 active:bg-amber-500/20";

const ACTION =
  "inline-flex h-11 shrink-0 touch-manipulation items-center justify-center rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40";

type Props = {
  id: string;
  isEmpty: boolean;
  onInsert: (text: string) => void;
  onDelete: () => void;
  onClear: () => void;
  onClose: () => void;
};

const ArabicKeyboard: React.FC<Props> = ({ id, isEmpty, onInsert, onDelete, onClear, onClose }) => {
  const t = useTranslations("Pages.Islam.Hadith.Keyboard");

  return (
    <div
      id={id}
      role="group"
      aria-label={t("Title")}
      onMouseDown={(event) => event.preventDefault()}
      className="mx-auto flex w-full max-w-2xl flex-col gap-1 rounded-xl border border-border/60 bg-background p-1.5 sm:gap-1.5 sm:p-3"
    >
      {ROWS.map((row) => (
        <div key={row[0]} lang="ar" dir="ltr" className="grid grid-cols-12 gap-0.5 sm:gap-1.5">
          {row.map((letter) => (
            <button key={letter} type="button" onClick={() => onInsert(letter)} className={KEY}>
              <span className="font-arabic text-xl leading-none">{letter}</span>
            </button>
          ))}
        </div>
      ))}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <button type="button" onClick={onClose} aria-label={t("Close")} title={t("Close")} className={ACTION}>
          <LuX size={18} />
        </button>
        <button type="button" disabled={isEmpty} onClick={onClear} className={ACTION}>
          {t("Clear")}
        </button>
        <button type="button" onClick={() => onInsert(" ")} className={`${KEY} flex-1 text-sm text-muted-foreground`}>
          {t("Space")}
        </button>
        <button
          type="button"
          disabled={isEmpty}
          onClick={onDelete}
          aria-label={t("Delete")}
          title={t("Delete")}
          className={ACTION}
        >
          <LuDelete size={20} />
        </button>
      </div>
    </div>
  );
};

export default ArabicKeyboard;
