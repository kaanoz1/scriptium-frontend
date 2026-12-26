"use client";

import React, { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { RootUpToQuran } from "@/classes/Islam/Quran/Root/UpToQuran";
import { Accordion } from "@/components/ui/accordion";
import RootRow from "@/app/[locale]/i/q/root/[latin]/components/RootRow";
import PageSwitcher from "@/components/Page/PageSwitcher";

const PAGE_SIZE = 50;

type Props = {
  root: RootUpToQuran;
};

const RootContainer: React.FC<Props> = ({ root }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const total = root.words.length;
  const pageCount = Math.ceil(total / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const shown = root.words.slice(start, start + PAGE_SIZE);

  const changePage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView();
  };

  return (
    <div ref={listRef} className="flex scroll-mt-28 flex-col gap-4">
      {pageCount > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
            {t("ShowingRange", {
              from: (start + 1).toLocaleString(locale),
              to: (start + shown.length).toLocaleString(locale),
              total: total.toLocaleString(locale),
            })}
          </p>
          <PageSwitcher page={page} pageCount={pageCount} onChange={changePage} />
        </div>
      )}
      <Accordion key={page} type="multiple" className="w-full">
        {shown.map((word, index) => (
          <RootRow
            key={start + index}
            accordionValue={String(start + index)}
            word={word}
          />
        ))}
      </Accordion>
      <PageSwitcher page={page} pageCount={pageCount} onChange={changePage} />
    </div>
  );
};

export default RootContainer;
