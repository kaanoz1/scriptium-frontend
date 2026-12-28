"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  NarratorGlyph,
  TwoScriptsGlyph,
} from "@/components/Icons/Islam";
import TraditionIndex, { TraditionSection } from "@/app/[locale]/components/TraditionIndex";

const SECTIONS: TraditionSection[] = [
  {
    key: "ArabicOnly",
    icon: <NarratorGlyph size={36} />,
    accent: "239 68 68",
    path: "ao",
    watermark: "الرجال",
  },
  { key: "Translated", icon: <TwoScriptsGlyph />, accent: "59 130 246" },
];

const Client: React.FC = () => {
  const locale = useLocale();
  const it = useTranslations("Terms.Islam");
  return (
    <TraditionIndex
      parentCrumbs={[{ label: it("this"), href: `/${locale}/i` }]}
      namespace="Pages.Islam.JarhTadil.Index"
      basePath="i/jt"
      native="الجرح والتعديل"
      nativeClassName="font-arabic"
      watermarkClassName="font-arabic"
      sections={SECTIONS}
    />
  );
};

export default Client;
