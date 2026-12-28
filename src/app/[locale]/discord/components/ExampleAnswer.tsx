import React from "react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArabicName, ArabicVerse } from "@/app/[locale]/discord/components/ArabicText";
import LoadingLink from "@/components/LoadingLink";
import { Locale } from "@/locale/config";
import { AssetManager } from "@/util/AssetManager";
import { knownChapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";

const CHAPTER = 94;
const VERSE = 6;
const CHAPTER_NAME = "الشرح";
const VERSE_TEXT = "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا";

const ExampleAnswer: React.FC = async () => {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Pages.Discord.Example");
  const chapter = t("Chapter", { name: knownChapterTitle(CHAPTER, locale).name });

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/50 p-5 md:p-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{t("Title")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("Caption")}{" "}
          <code className="font-mono text-foreground wrap-anywhere">
            /quran verse chapter:{CHAPTER} verse:{VERSE}
          </code>
        </p>
      </div>

      <div className="flex gap-3 md:gap-4">
        <Image
          src={AssetManager.ScriptiumIconLightPadded}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full border border-border/60"
        />
        <div className="flex min-w-0 max-w-xl flex-1 flex-col gap-3 rounded-lg border border-border/60 border-l-4 border-l-[#5865F2] bg-background/80 p-4">
          <LoadingLink
            href={`/${locale}/i/q/${CHAPTER}/${VERSE}`}
            className="font-semibold text-[#5865F2] hover:underline dark:text-[#949CF7]"
          >
            {chapter} (<ArabicName>{CHAPTER_NAME}</ArabicName>) · {CHAPTER}:{VERSE}
          </LoadingLink>
          <ArabicVerse>{VERSE_TEXT}</ArabicVerse>
          <p className="text-sm leading-relaxed">{t("Translation")}</p>
          <p className="text-xs text-muted-foreground">{t("Source")} · Scriptium</p>
        </div>
      </div>
    </section>
  );
};

export default ExampleAnswer;
