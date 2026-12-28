"use client";

import React from "react";
import {
  BasilicaGlyph,
  ChaliceGlyph,
  ChurchFatherGlyph,
  CouncilGlyph,
  GospelGlyph,
  HiddenJarGlyph,
  InitialGlyph,
  KeysGlyph,
  TrinityGlyph,
} from "@/components/Icons/Christianity";
import TraditionIndex, {
  TraditionSection,
} from "@/app/[locale]/components/TraditionIndex";
import { greekSerif } from "@/fonts/Watermark";

const SECTIONS: TraditionSection[] = [
  {
    key: "Bible",
    icon: <GospelGlyph size={36} />,
    accent: "59 130 246",
    watermark: "Βίβλος",
  },
  { key: "Apocrypha", icon: <HiddenJarGlyph />, accent: "100 116 139" },
  { key: "Exegesis", icon: <InitialGlyph />, accent: "20 184 166" },
  {
    key: "Patristics",
    icon: <ChurchFatherGlyph />,
    accent: "245 158 11",
    watermark: "Patres",
  },
  { key: "Councils", icon: <CouncilGlyph />, accent: "168 85 247" },
  { key: "Dogmatics", icon: <TrinityGlyph />, accent: "99 102 241" },
  {
    key: "CanonLaw",
    icon: <KeysGlyph />,
    accent: "239 68 68",
    watermark: "Ius",
  },
  { key: "Liturgy", icon: <ChaliceGlyph />, accent: "236 72 153" },
  {
    key: "History",
    icon: <BasilicaGlyph />,
    accent: "234 88 12",
    watermark: "Historia",
  },
];

const Client: React.FC = () => (
  <TraditionIndex
    namespace="Pages.Christianity.Index"
    basePath="c"
    native="Χριστιανισμός"
    nativeClassName={greekSerif.className}
    watermarkClassName={greekSerif.className}
    sections={SECTIONS}
  />
);

export default Client;
