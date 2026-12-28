"use client";

import React from "react";
import { useLocale } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { TTopicPlain } from "@/dto/Islam/Hadith/ArabicOnly";

const TopicPaths: React.FC<{ paths: TTopicPlain[][] }> = ({ paths }) => {
  const locale = useLocale();
  return (
    <ul dir="rtl" className="flex flex-col gap-3">
      {paths.map((path, i) => (
        <li key={i} className="flex flex-wrap items-baseline gap-x-2 text-muted-foreground">
          {path.map((topic, j) => (
            <React.Fragment key={topic.id}>
              {j > 0 && <span aria-hidden>‹</span>}
              <LoadingLink
                href={`/${locale}/i/h/ao/topic/${topic.id}`}
                title={topic.name}
                className="max-w-72 truncate font-arabic text-base hover:text-foreground hover:underline"
              >
                {topic.name}
              </LoadingLink>
            </React.Fragment>
          ))}
        </li>
      ))}
    </ul>
  );
};

export default TopicPaths;
