"use client";

import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { motion, Reorder, useDragControls } from "framer-motion";
import { ChevronDown, ChevronUp, GripVertical, Search, X } from "lucide-react";
import { HiLanguage } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import { QuranTranslationPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranTranslationPreferences";
import { groupTranslationsByLanguage } from "@/app/[locale]/i/q/logic/groupTranslationsByLanguage";
import { cn } from "@/lib/utils";

const NAMESPACE = "Pages.Islam.Quran.Components.TranslationPicker";

const translatorNames = (translation: TranslationComplete): string =>
  translation.authors
    .map((a) => a.name)
    .filter((name) => name !== translation.name)
    .join(", ");

type PreferredRowProps = {
  translation: TranslationComplete;
  position: number;
  count: number;
  languageLabel: string;
  onMove: (translation: TranslationComplete, offset: number) => void;
};

const PreferredRow: React.FC<PreferredRowProps> = observer(
  ({ translation, position, count, languageLabel, onMove }) => {
    const t = useTranslations(NAMESPACE);
    const preferences = QuranTranslationPreferences.getInstance();
    const dragControls = useDragControls();
    const name = translation.name;
    const translators = translatorNames(translation);

    return (
      <Reorder.Item
        value={translation.id}
        dragListener={false}
        dragControls={dragControls}
        className="relative flex items-center gap-2 rounded-md border border-primary/40 bg-background p-2 pr-1"
        whileDrag={{ scale: 1.02, boxShadow: "0 8px 24px rgb(0 0 0 / 0.15)", zIndex: 1 }}
      >
        <button
          type="button"
          aria-label={t("DragHandle", { name })}
          onPointerDown={(e) => {
            e.preventDefault();
            dragControls.start(e);
          }}
          onKeyDown={(e) => {
            const offset = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
            if (offset === 0) return;
            e.preventDefault();
            onMove(translation, offset);
          }}
          className="flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:cursor-grabbing"
        >
          <GripVertical size={16} aria-hidden />
        </button>

        <span className="w-4 shrink-0 text-center font-mono text-xs tabular-nums text-muted-foreground" aria-hidden>
          {position}
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-semibold">{name}</span>
          <span className="truncate text-xs text-muted-foreground">
            {translators ? `${translators} · ${languageLabel}` : languageLabel}
          </span>
        </div>

        <div className="flex shrink-0 items-center">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t("MoveUp", { name })}
            disabled={position === 1}
            onClick={() => onMove(translation, -1)}
          >
            <ChevronUp aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t("MoveDown", { name })}
            disabled={position === count}
            onClick={() => onMove(translation, 1)}
          >
            <ChevronDown aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={t("Remove", { name })}
            title={preferences.canRemove ? undefined : t("KeepOne")}
            disabled={!preferences.canRemove}
            onClick={() => preferences.removePreferred(translation)}
          >
            <X aria-hidden />
          </Button>
        </div>
      </Reorder.Item>
    );
  },
);

const QuranTranslationChangeButton: React.FC = observer(() => {
  const t = useTranslations(NAMESPACE);
  const locale = useLocale();
  const preferences = QuranTranslationPreferences.getInstance();
  const preferred = preferences.preferredTranslations;
  const [query, setQuery] = useState("");
  const [announcement, setAnnouncement] = useState("");

  const groups = groupTranslationsByLanguage(preferences.allTranslations, locale);
  const labelOf = new Map(groups.flatMap((g) => g.translations.map((tr) => [tr.id, g.label] as const)));

  const needle = query.trim().toLocaleLowerCase(locale);
  const matches = (translation: TranslationComplete, languageLabel: string) =>
    needle === "" ||
    [translation.name, translatorNames(translation), languageLabel].some((text) =>
      text.toLocaleLowerCase(locale).includes(needle),
    );
  const shownGroups = groups
    .map((g) => ({ ...g, translations: g.translations.filter((tr) => matches(tr, g.label)) }))
    .filter((g) => g.translations.length > 0);

  const move = (translation: TranslationComplete, offset: number) => {
    preferences.move(translation, offset);
    const position = preferences.preferredTranslations.findIndex((tr) => tr.id === translation.id) + 1;
    setAnnouncement(t("Moved", { name: translation.name, position }));
  };

  const toggle = (translation: TranslationComplete) => {
    if (preferences.isPreferred(translation)) preferences.removePreferred(translation);
    else preferences.addPreferredTranslation(translation);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t("Trigger")} title={t("Trigger")}>
          <HiLanguage size={18} aria-hidden />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("Title")}</DialogTitle>
          <DialogDescription>{t("Description")}</DialogDescription>
        </DialogHeader>

        <motion.div layoutScroll className="-mx-1 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-1 py-0.5">
          <section aria-labelledby="translation-picker-selected" className="flex shrink-0 flex-col gap-2">
            <header className="flex items-baseline justify-between gap-2">
              <h3 id="translation-picker-selected" className="text-sm font-semibold">
                {t("Selected")} <span className="font-mono text-xs text-muted-foreground">{preferred.length}</span>
              </h3>
              {preferred.length > 1 && <p className="text-xs text-muted-foreground">{t("OrderHint")}</p>}
            </header>
            <Reorder.Group
              as="ol"
              axis="y"
              values={preferred.map((tr) => tr.id)}
              onReorder={(ids: number[]) => preferences.reorder(ids)}
              className="flex flex-col gap-1.5"
            >
              {preferred.map((translation, index) => (
                <PreferredRow
                  key={translation.id}
                  translation={translation}
                  position={index + 1}
                  count={preferred.length}
                  languageLabel={labelOf.get(translation.id) ?? translation.language.nameEnglish}
                  onMove={move}
                />
              ))}
            </Reorder.Group>
            <p aria-live="polite" className="sr-only">
              {announcement}
            </p>
          </section>

          <section aria-labelledby="translation-picker-all" className="flex min-h-48 flex-1 flex-col gap-2 border-t pt-4">
            <h3 id="translation-picker-all" className="text-sm font-semibold">
              {t("All")} <span className="font-mono text-xs text-muted-foreground">{preferences.allTranslations.length}</span>
            </h3>
            <div className="relative shrink-0">
              <Search size={14} aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Search")}
                aria-label={t("Search")}
                className="pl-8"
              />
            </div>

            <div className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
              {shownGroups.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">{t("NoResults")}</p>
              ) : (
                shownGroups.map((group) => (
                  <div key={group.code} role="group" aria-labelledby={`translation-picker-lang-${group.code}`}>
                    <h4
                      id={`translation-picker-lang-${group.code}`}
                      className="sticky top-0 z-10 flex items-center gap-2 bg-background/95 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground backdrop-blur"
                    >
                      {group.label}
                      <span className="rounded-full bg-muted px-1.5 font-mono text-[10px] tabular-nums">
                        {group.translations.length}
                      </span>
                    </h4>
                    <ul className="flex flex-col gap-1">
                      {group.translations.map((translation) => {
                        const checked = preferences.isPreferred(translation);
                        const locked = checked && !preferences.canRemove;
                        const translators = translatorNames(translation);
                        return (
                          <li key={translation.id}>
                            <label
                              title={locked ? t("KeepOne") : undefined}
                              className={cn(
                                "flex items-start gap-3 rounded-md border p-2.5 transition-colors",
                                locked ? "cursor-not-allowed" : "cursor-pointer",
                                checked ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50",
                              )}
                            >
                              <Checkbox
                                checked={checked}
                                disabled={locked}
                                onCheckedChange={() => toggle(translation)}
                                className="mt-0.5"
                              />
                              <span className="flex min-w-0 flex-col">
                                <span className="text-sm font-medium">{translation.name}</span>
                                {translators && <span className="text-xs text-muted-foreground">{translators}</span>}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </section>
        </motion.div>

        <DialogFooter className="mt-auto">
          <DialogClose asChild>
            <Button variant="default">{t("Done")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
});

export default QuranTranslationChangeButton;
