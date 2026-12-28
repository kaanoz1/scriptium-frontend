"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  CodexGlyph,
  MarginaliaGlyph,
  TwoScriptsGlyph,
} from "@/components/Icons/Islam";
import TraditionIndex, {
  TraditionSection,
} from "@/app/[locale]/components/TraditionIndex";

const SECTIONS: TraditionSection[] = [
  {
    key: "ArabicOnly",
    icon: <CodexGlyph size={36} />,
    accent: "245 158 11",
    path: "ao",
    watermark: "الحديث",
  },
  { key: "Translated", icon: <TwoScriptsGlyph />, accent: "59 130 246" },
  { key: "HadithCommentaries", icon: <MarginaliaGlyph />, accent: "20 184 166", watermark: "شروح" },
];

const Client: React.FC = () => {
  const locale = useLocale();
  const it = useTranslations("Terms.Islam");
  return (
    <TraditionIndex
      parentCrumbs={[{ label: it("this"), href: `/${locale}/i` }]}
      namespace="Pages.Islam.Hadith.Index"
      basePath="i/h"
      native="الحديث النبوي"
      nativeClassName="font-arabic"
      watermarkClassName="font-arabic"
      sections={SECTIONS}
    />
  );
};

export default Client;
