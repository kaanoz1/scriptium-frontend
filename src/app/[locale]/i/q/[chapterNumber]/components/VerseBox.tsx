"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import { useLocale, useTranslations } from "next-intl";
import { LuExternalLink } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { VerseComplete } from "@/classes/Islam/Quran/Verse/Complete";
import VerseText from "@/app/[locale]/i/q/[chapterNumber]/components/VerseText";
import VerseBoxTranslation from "@/app/[locale]/i/q/[chapterNumber]/components/VerseBoxTranslation";
import ShareButton from "@/app/[locale]/i/q/[chapterNumber]/components/UtilToolButtons/ShareButton";
import { ChapterComplete } from "@/classes/Islam/Quran/Chapter/Complete";
import { ClientUtils } from "@/util/ClientUtils";
import LoadingLink from "@/components/LoadingLink";
import { SITE_URL } from "@/configuration";
import { pickTransliteration } from "@/util/Islam/Quran/Verse/pickTransliteration";
import { languageLabel } from "@/app/[locale]/i/q/logic/groupTranslationsByLanguage";

type Props = {
  chapter: ChapterComplete;
  verse: VerseComplete;
};

const VerseBox: React.FC<Props> = observer(({ chapter, verse }) => {
  const preferences = usePreferences().quranView;

  const locale = useLocale();

  const qt = useTranslations("Terms.Islam.Quran");
  const lt = useTranslations("Terms.Labels");

  const verseNumber = verse.sequence;
  const chapterNumber = chapter.sequence;
  const transliteration = pickTransliteration(
    verse,
    locale,
    preferences.shouldEnglishTransliterationFallback,
  );

  const t = useTranslations(
    "Pages.Islam.Quran.Chapter.Components.VerseContainer.VerseBox",
  );

  const preferredTranslations =
    usePreferences().quranTranslations.preferredTranslations;
  const variations = usePreferences().quranTextVariations.preferredVariations;

  const getShareText = () =>
    ClientUtils.Islam.Quran.Verse.createVerseShareText(
      chapter,
      verse,
      preferredTranslations,
      locale,
      qt("this"),
      variations,
    );

  return (
    <article
      id={`verse-${verseNumber}`}
      className="group relative scroll-mt-40 rounded-2xl border border-border/60 bg-card/90 p-5 transition-all [contain-intrinsic-size:auto_22rem] [content-visibility:auto] duration-300 hover:border-emerald-500/30 hover:bg-card hover:shadow-lg hover:shadow-black/[0.03] md:p-7"
    >
      <header className="mb-5 flex w-full items-center justify-between">
        <LoadingLink
          href={`/${locale}/i/q/${chapterNumber}/${verseNumber}`}
          aria-label={qt("Verse.Numbered", { number: verseNumber })}
          className="flex h-8 min-w-8 items-center justify-center rounded-full bg-foreground px-2 text-xs font-semibold tabular-nums text-background transition-colors hover:bg-emerald-600 hover:text-white"
        >
          {verseNumber}
        </LoadingLink>

        <div className="flex gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
          <ShareButton
            getShareText={getShareText}
            arabicLines={variations.map((variation) => verse[variation])}
            shareUrl={`${SITE_URL}/${locale}/i/q/${chapterNumber}/${verseNumber}`}
          />

          <Button variant="ghost" size="icon" asChild>
            <LoadingLink
              href={`/${locale}/i/q/${chapterNumber}/${verseNumber}`}
              aria-label={lt("OpenVerse")}
            >
              <LuExternalLink size={16} />
            </LoadingLink>
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {preferences.shouldVerseTextShown && (
          <div className="w-full text-right">
            <VerseText verse={verse} />
          </div>
        )}

        {preferences.shouldTranslationShown && (
          <div className="w-full border-t border-dashed border-border/60 pt-5">
            <VerseBoxTranslation verse={verse} />
          </div>
        )}
      </div>

      {preferences.shouldTransliterationShown && (
        <footer className="mt-5 rounded-xl border border-border/40 bg-muted/40 px-4 py-3">
          {transliteration ? (
            <>
              <p className="text-sm italic leading-relaxed text-muted-foreground">
                {stripHtml(transliteration.text)}
              </p>
              {transliteration.language.code !== locale && (
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                  {t("TransliterationLanguage", {
                    language: languageLabel(
                      transliteration.language.code,
                      transliteration.language.nameEnglish,
                      locale,
                    ),
                  })}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm italic text-muted-foreground opacity-50">
              {t("NoTransliterationAvailable")}
            </p>
          )}
        </footer>
      )}
    </article>
  );
});

export default VerseBox;

const stripHtml = (html: string): string => {
  return html.replace(/<[^>]*>?/gm, "");
};
