"use client";

import React from "react";
import {
  DafGlyph,
  OilLampGlyph,
  PomegranateGlyph,
  ResponsaGlyph,
  SefirotGlyph,
  SixOrdersGlyph,
  TabletsGlyph,
  TargumGlyph,
  TorahScrollGlyph,
} from "@/components/Icons/Judaism";
import TraditionIndex, {
  TraditionSection,
} from "@/app/[locale]/components/TraditionIndex";
import { hebrewSerif } from "@/fonts/Watermark";

const SECTIONS: TraditionSection[] = [
  {
    key: "Tanakh",
    icon: <TorahScrollGlyph size={36} />,
    accent: "245 158 11",
    watermark: "תורה",
  },
  { key: "Mishnah", icon: <SixOrdersGlyph />, accent: "20 184 166" },
  { key: "Talmud", icon: <DafGlyph />, accent: "59 130 246" },
  { key: "Midrash", icon: <PomegranateGlyph />, accent: "168 85 247" },
  { key: "Targum", icon: <TargumGlyph />, accent: "16 185 129" },
  { key: "Halakha", icon: <TabletsGlyph />, accent: "239 68 68" },
  {
    key: "Responsa",
    icon: <ResponsaGlyph />,
    accent: "234 88 12",
  },
  { key: "Philosophy", icon: <OilLampGlyph />, accent: "99 102 241" },
  { key: "Kabbalah", icon: <SefirotGlyph />, accent: "236 72 153" },
];

const Client: React.FC = () => (
  <TraditionIndex
    namespace="Pages.Judaism.Index"
    basePath="j"
    native="יהדות"
    nativeClassName={hebrewSerif.className}
    watermarkClassName={hebrewSerif.className}
    sections={SECTIONS}
  />
);

export default Client;
