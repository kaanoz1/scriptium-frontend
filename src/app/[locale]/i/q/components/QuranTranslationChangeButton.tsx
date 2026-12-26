"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { HiLanguage } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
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

const loadPicker = () => import("@/app/[locale]/i/q/components/QuranTranslationPicker");

const QuranTranslationPicker = dynamic(loadPicker, {
  ssr: false,
  loading: () => <div className="min-h-96 animate-pulse rounded-md bg-muted/50" />,
});

const QuranTranslationChangeButton: React.FC = () => {
  const t = useTranslations("Pages.Islam.Quran.Components.TranslationPicker");
  const [query, setQuery] = useState("");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t("Trigger")} title={t("Trigger")} onPointerEnter={loadPicker} onFocus={loadPicker}>
          <HiLanguage size={18} aria-hidden />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("Title")}</DialogTitle>
          <DialogDescription>{t("Description")}</DialogDescription>
        </DialogHeader>

        <QuranTranslationPicker query={query} onQueryChange={setQuery} />

        <DialogFooter className="mt-auto">
          <DialogClose asChild>
            <Button variant="default">{t("Done")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default QuranTranslationChangeButton;
