"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { THadithComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import Disclosure from "@/app/[locale]/i/h/ao/components/Disclosure";
import ReadingText from "@/app/[locale]/i/h/ao/components/ReadingText";
import SourceNote from "@/app/[locale]/i/h/ao/components/SourceNote";
import TopicPaths from "@/app/[locale]/i/h/ao/components/TopicPaths";

const Detail: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="flex flex-col gap-3">
    <h2 className="text-sm text-muted-foreground">{title}</h2>
    {children}
  </div>
);

const HadithDetails: React.FC<{ hadith: THadithComplete }> = ({
  hadith: { page, topicPaths, tarafText },
}) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");

  return (
    <Disclosure
      title={t("Hadith.Details")}
      meta={t("Hadith.PageInBook", { page: page.toLocaleString(locale) })}
    >
      <div className="flex flex-col gap-6">
        {topicPaths.length > 0 && (
          <Detail title={t("Common.Topics")}>
            <TopicPaths paths={topicPaths} />
          </Detail>
        )}
        {tarafText && (
          <Detail title={t("Hadith.Taraf")}>
            <ReadingText scale={0.7}>{tarafText}</ReadingText>
          </Detail>
        )}
        <SourceNote />
      </div>
    </Disclosure>
  );
};

export default HadithDetails;
