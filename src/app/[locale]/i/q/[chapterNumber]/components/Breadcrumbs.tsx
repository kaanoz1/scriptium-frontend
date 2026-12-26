"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { ChapterComplete } from "@/classes/Islam/Quran/Chapter/Complete";
import { chapterReading } from "@/util/Islam/Quran/Chapter/chapterName";
import PageBreadcrumbs from "@/components/Page/PageBreadcrumbs";

type Props = {
  chapter: ChapterComplete;
};

const Breadcrumbs: React.FC<Props> = observer(({ chapter }) => {
  const locale = useLocale();
  const t = useTranslations("Terms.Islam");


  return (
    <PageBreadcrumbs
      items={[
        { label: t("this"), href: `/${locale}/i`, hideOnMobile: true },
        { label: t("Quran.this"), href: `/${locale}/i/q` },
        { label: `${chapter.sequence}. ${chapterReading(chapter, locale)}` },
      ]}
    />
  );
});

export default Breadcrumbs;
