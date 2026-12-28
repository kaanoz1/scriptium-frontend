"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { HadithComplete } from "@/classes/Islam/Hadith/ArabicOnly/HadithComplete";
import LoadingLink from "@/components/LoadingLink";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import CopyLinkButton from "@/app/[locale]/i/h/ao/components/CopyLinkButton";
import SettingsButton from "@/app/[locale]/i/h/ao/components/SettingsButton";

const NEIGHBOUR_CLASS = "flex h-9 items-center gap-1 rounded-lg px-2 text-sm hover:bg-muted";

const HadithToolbar: React.FC<{ hadith: HadithComplete }> = ({ hadith }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const { book, number, previousNumber, nextNumber } = hadith.data;
  const bookHref = `/${locale}/i/h/ao/${book.id}`;

  return (
    <div className="sticky top-[calc(var(--navbar-offset,5rem)+0.5rem)] z-20 -mx-2 flex items-center justify-between gap-2 rounded-full bg-background/80 px-2 py-1 backdrop-blur-xl">
      <HadithBreadcrumbs
        className="min-w-0 flex-1"
        items={[
          { label: <ArabicText>{book.name}</ArabicText>, href: bookHref },
          { label: number.toLocaleString(locale) },
        ]}
      />
      <div className="flex shrink-0 items-center">
        {previousNumber && (
          <LoadingLink href={`${bookHref}/${previousNumber}`} className={NEIGHBOUR_CLASS} aria-label={t("Previous")}>
            <LuChevronLeft />
            <span className="tabular-nums">{previousNumber.toLocaleString(locale)}</span>
          </LoadingLink>
        )}
        {nextNumber && (
          <LoadingLink href={`${bookHref}/${nextNumber}`} className={NEIGHBOUR_CLASS} aria-label={t("Next")}>
            <span className="tabular-nums">{nextNumber.toLocaleString(locale)}</span>
            <LuChevronRight />
          </LoadingLink>
        )}
        <SettingsButton />
        <CopyLinkButton title={`${book.name} ${number}`} text={hadith.matn} />
      </div>
    </div>
  );
};

export default HadithToolbar;
