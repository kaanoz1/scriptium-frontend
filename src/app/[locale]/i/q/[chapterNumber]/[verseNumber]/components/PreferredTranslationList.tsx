"use client";

import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/context/PreferencesContext";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import TranslationRow from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/TranslationRow";
import type {
  SortableTranslationListProps,
  StartDrag,
} from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/SortableTranslationList";

type Props = {
  textOf: (translation: TranslationComplete) => string | undefined;
  revealedId: number | null;
  onTap: (id: number) => void;
};

const PreferredTranslationList: React.FC<Props> = observer(
  ({ textOf, revealedId, onTap }) => {
    const t = useTranslations("Pages.Islam.Quran.Components.TranslationPicker");
    const preferences = usePreferences().quranTranslations;
    const translations = preferences.preferredTranslations;
    const [announcement, setAnnouncement] = useState("");
    const [SortableList, setSortableList] =
      useState<React.ComponentType<SortableTranslationListProps> | null>(null);

    const canReorder = translations.length > 1;

    const loadSortableList = async (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse" || !canReorder || SortableList) return;
      const { default: loaded } = await import(
        "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/SortableTranslationList"
      );
      setSortableList(() => loaded);
    };

    const move = (translation: TranslationComplete, offset: number, button: HTMLElement) => {
      preferences.move(translation, offset);
      const position =
        preferences.preferredTranslations.findIndex((tr) => tr.id === translation.id) + 1;
      setAnnouncement(t("Moved", { name: translation.name, position }));
      requestAnimationFrame(() => button.focus({ preventScroll: true }));
    };

    const renderControls = (translation: TranslationComplete, startDrag?: StartDrag) => {
      const name = translation.name;
      const index = translations.findIndex((tr) => tr.id === translation.id);

      return (
        <>
          <button
            type="button"
            aria-label={t("DragHandle", { name })}
            onPointerDown={(e) => {
              e.preventDefault();
              startDrag?.(e);
            }}
            onKeyDown={(e) => {
              const offset = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
              if (offset === 0) return;
              e.preventDefault();
              move(translation, offset, e.currentTarget);
            }}
            className="hidden size-7 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:cursor-grabbing [@media(hover:hover)]:flex"
          >
            <GripVertical size={16} aria-hidden />
          </button>
          <Button
            variant="outline"
            size="icon"
            aria-label={t("MoveUp", { name })}
            disabled={index === 0}
            onClick={(e) => move(translation, -1, e.currentTarget)}
            className="[@media(hover:hover)]:hidden"
          >
            <ChevronUp aria-hidden />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={t("MoveDown", { name })}
            disabled={index === translations.length - 1}
            onClick={(e) => move(translation, 1, e.currentTarget)}
            className="[@media(hover:hover)]:hidden"
          >
            <ChevronDown aria-hidden />
          </Button>
        </>
      );
    };

    const renderRow = (translation: TranslationComplete, startDrag?: StartDrag) => (
      <TranslationRow
        key={translation.id}
        translation={translation}
        text={textOf(translation)}
        isPreferred
        controls={canReorder && renderControls(translation, startDrag)}
        areControlsRevealed={revealedId === translation.id}
        onTap={onTap}
      />
    );

    return (
      <div onPointerEnter={loadSortableList}>
        {SortableList ? (
          <SortableList
            translations={translations}
            onReorder={(ids) => preferences.reorder(ids)}
            renderRow={renderRow}
          />
        ) : (
          <div className="flex flex-col divide-y">
            {translations.map((translation) => renderRow(translation))}
          </div>
        )}
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>
    );
  },
);

export default PreferredTranslationList;
