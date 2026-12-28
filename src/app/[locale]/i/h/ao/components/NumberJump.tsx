"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useLoadingRouter } from "@/context/LoadingContext";
import { TBookComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { ResponseCodes } from "@/util/types/ResponseCodes";

type JumpError = "NumberNotFound" | "NumberLookupFailed";

const toWesternDigits = (text: string) =>
  text.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 0xf));

const findNumber = async (bookId: number, number: number): Promise<JumpError | null> => {
  if (number < 1) return "NumberNotFound";
  const { ok, status } = await BackendApi.HadithArabicOnlyController.locate(bookId, number);
  if (ok) return null;
  return status === ResponseCodes.NOT_FOUND ? "NumberNotFound" : "NumberLookupFailed";
};

const NumberJump: React.FC<{ book: TBookComplete }> = ({ book }) => {
  const locale = useLocale();
  const router = useLoadingRouter();
  const t = useTranslations("Pages.Islam.Hadith.Book");
  const [input, setInput] = useState("");
  const [error, setError] = useState<JumpError | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const number = Number.parseInt(input, 10);
    if (!Number.isInteger(number)) return;
    const failure = await findNumber(book.id, number);
    setError(failure);
    if (!failure) router.push(`/${locale}/i/h/ao/${book.id}/${number}`);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:w-52">
      <div className="flex items-center rounded-xl border border-border/60 bg-background p-1 focus-within:border-foreground/30">
        <input
          inputMode="numeric"
          value={input}
          onChange={(e) => setInput(toWesternDigits(e.target.value).replace(/\D/g, ""))}
          placeholder={`${book.firstNumber}–${book.lastNumber}`}
          aria-label={t("JumpTo")}
          title={t("JumpTo")}
          className="h-11 min-w-0 flex-1 bg-transparent px-3 tabular-nums outline-none"
        />
        <Button type="submit" variant="ghost" size="lg" className="rounded-lg">
          {t("Go")}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {t(error)}
        </p>
      )}
    </form>
  );
};

export default NumberJump;
