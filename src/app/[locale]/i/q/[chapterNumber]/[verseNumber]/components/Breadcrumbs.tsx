"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { VerseBoth } from "@/classes/Islam/Quran/Verse/Both";
import { chapterReading } from "@/util/Islam/Quran/Chapter/chapterName";
import PageBreadcrumbs from "@/components/Page/PageBreadcrumbs";

type Props = {
  verse: VerseBoth;
};

const Breadcrumbs: React.FC<Props> = observer(({ verse }) => {
  const locale = useLocale();
  const t = useTranslations("Terms.Islam");

  const chapter = verse.chapter;

  return (
    <PageBreadcrumbs
      className="[&>ol]:border-0 [&>ol]:bg-transparent [&>ol]:shadow-none"
      items={[
        { label: t("this"), href: `/${locale}/i`, hideOnMobile: true },
        { label: t("Quran.this"), href: `/${locale}/i/q`, hideOnMobile: true },
        {
          label: `${chapter.sequence}. ${chapterReading(chapter, locale)}`,
          href: `/${locale}/i/q/${chapter.sequence}`,
        },
        { label: t("Quran.Verse.Numbered", { number: verse.sequence }) },
      ]}
    />
  );
});

export default Breadcrumbs;
