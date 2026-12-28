"use client";

import React from "react";
import {
  HijraGlyph,
  IsnadGlyph,
  KalamGlyph,
  MarginaliaGlyph,
  MizanGlyph,
  MushafGlyph,
  NarratorGlyph,
  RootsGlyph,
  SemaGlyph,
} from "@/components/Icons/Islam";
import HadithEmblem from "@/components/AnimatedIcons/HadithEmblem";
import JarhTadilEmblem from "@/components/AnimatedIcons/JarhTadilEmblem";
import QuranEmblem from "@/components/AnimatedIcons/QuranEmblem";
import TraditionIndex, {
  TraditionSection,
} from "@/app/[locale]/components/TraditionIndex";

const SECTIONS: TraditionSection[] = [
  {
    key: "Quran",
    icon: <MushafGlyph size={36} />,
    animatedIcon: QuranEmblem,
    accent: "16 185 129",
    path: "q",
    watermark: "القرآن",
  },
  { key: "Tafsir", icon: <MarginaliaGlyph />, accent: "20 184 166" },
  {
    key: "Hadith",
    icon: <IsnadGlyph />,
    animatedIcon: HadithEmblem,
    accent: "245 158 11",
    path: "h",
    watermark: "الحديث",
  },
  {
    key: "JarhTadil",
    icon: <NarratorGlyph />,
    animatedIcon: JarhTadilEmblem,
    accent: "239 68 68",
    path: "jt",
    watermark: "الرجال",
  },
  { key: "Fiqh", icon: <MizanGlyph />, accent: "59 130 246" },
  { key: "Usul", icon: <RootsGlyph />, accent: "99 102 241" },
  { key: "Kalam", icon: <KalamGlyph />, accent: "168 85 247" },
  { key: "Sirah", icon: <HijraGlyph />, accent: "234 88 12" },
  { key: "Tasawwuf", icon: <SemaGlyph />, accent: "236 72 153" },
];

const Client: React.FC = () => (
  <TraditionIndex
    namespace="Pages.Islam.Index"
    basePath="i"
    native="الإسلام"
    nativeClassName="font-arabic"
    watermarkClassName="font-arabic"
    sections={SECTIONS}
  />
);

export default Client;
