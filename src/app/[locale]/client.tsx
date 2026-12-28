"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import HeroSection from "./components/HeroSection";
import HeroBackground from "./components/HeroBackground";
import ScriptureCard from "./components/ScriptureCard";
import {
  BuddhismGlyph,
  ChristianityGlyph,
  HinduismGlyph,
  IslamGlyph,
  JudaismGlyph,
} from "@/components/Icons/Traditions";
import { instrumentSerif } from "@/fonts";
import { devanagariSerif, greekSerif, hebrewSerif } from "@/fonts/Watermark";
import { cn } from "@/lib/utils";

const Client: React.FC = () => {
  const t = useTranslations("Pages.Home");
  const st = useTranslations("Pages.Islam.Index.Sciences");
  const ct = useTranslations("Pages.Christianity.Index.Sciences");
  const jt = useTranslations("Pages.Judaism.Index.Sciences");
  const nt = useTranslations("Pages.About.Support");
  const mt = useTranslations("Pages.Home.Messages");
  const locale = useLocale();

  return (
    <main className="relative overflow-hidden px-6 md:px-8">
      <HeroBackground />

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mx-auto flex w-full max-w-6xl flex-col items-center">
        <section className="flex min-h-[calc(100vh-150px)] w-full items-center justify-center py-16">
          <HeroSection />
        </section>

        <section className="w-full pb-24">
          <h2
            className={cn(
              instrumentSerif.className,
              "mb-8 border-b border-border/60 pb-6 text-4xl tracking-tight md:text-5xl",
            )}
          >
            {t("CollectionTitle")}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            <ScriptureCard
              featured
              className="md:col-span-2 md:row-span-2"
              title={t("IslamCard.Title")}
              icon={<IslamGlyph size={36} />}
              watermark="الإسلام"
              watermarkClassName="font-arabic"
              accent="16 185 129"
              href={`/${locale}/i`}
              ctaLabel={t("Open")}
              tags={[
                st("Quran.Title"),
                st("Tafsir.Title"),
                st("Hadith.Title"),
                st("Fiqh.Title"),
                st("Kalam.Title"),
                st("JarhTadil.Title"),
              ]}
            />
            <ScriptureCard
              title={t("ChristianityCard.Title")}
              icon={<ChristianityGlyph />}
              watermark="Χριστός"
              watermarkClassName={greekSerif.className}
              accent="59 130 246"
              href={`/${locale}/c`}
              comingSoon
              comingSoonLabel={t("ComingSoon")}
              ctaLabel={t("Open")}
              tags={[
                ct("Bible.Title"),
                ct("Patristics.Title"),
                ct("Councils.Title"),
                ct("Dogmatics.Title"),
                ct("CanonLaw.Title"),
              ]}
            />
            <ScriptureCard
              title={t("JudaismCard.Title")}
              icon={<JudaismGlyph />}
              watermark="תורה"
              watermarkClassName={hebrewSerif.className}
              accent="245 158 11"
              href={`/${locale}/j`}
              comingSoon
              comingSoonLabel={t("ComingSoon")}
              ctaLabel={t("Open")}
              tags={[
                jt("Tanakh.Title"),
                jt("Mishnah.Title"),
                jt("Talmud.Title"),
                jt("Midrash.Title"),
                jt("Halakha.Title"),
              ]}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <ScriptureCard
              title={t("HinduismCard.Title")}
              description={t("HinduismCard.Description")}
              icon={<HinduismGlyph />}
              watermark="ॐ"
              watermarkClassName={devanagariSerif.className}
              accent="249 115 22"
              disabledLabel={nt("NotActiveYet")}
              disabledTooltip={mt("DatabaseIncapability")}
            />
            <ScriptureCard
              title={t("BuddhismCard.Title")}
              description={t("BuddhismCard.Description")}
              icon={<BuddhismGlyph />}
              watermark="धम्म"
              watermarkClassName={devanagariSerif.className}
              accent="234 179 8"
              disabledLabel={nt("NotActiveYet")}
              disabledTooltip={mt("DatabaseIncapability")}
            />
          </div>
        </section>
      </div>
    </main>
  );
};

export default Client;
