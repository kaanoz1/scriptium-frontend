"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuKeyboard } from "react-icons/lu";
import { cn } from "@/lib/utils";

type Props = {
  isOpen: boolean;
  keyboardId: string;
  onToggle: () => void;
  label?: string;
  openClassName?: string;
  className?: string;
};

const KeyboardToggle: React.FC<Props> = ({
  isOpen,
  keyboardId,
  onToggle,
  label,
  openClassName = "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  className,
}) => {
  const t = useTranslations("Pages.Islam.Hadith.Keyboard");
  const title = label ?? t("Title");

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={keyboardId}
      aria-label={title}
      title={title}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onToggle}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 transition-colors",
        isOpen ? openClassName : "text-muted-foreground hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      <LuKeyboard size={17} />
      <span aria-hidden className="font-arabic text-base leading-none">
        ابت
      </span>
    </button>
  );
};

export default KeyboardToggle;
