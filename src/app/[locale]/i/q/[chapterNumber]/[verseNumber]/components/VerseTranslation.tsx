import React from "react";
import { VerseBoth } from "@/classes/Islam/Quran/Verse/Both";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import { useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";

type Props = {
  verse: VerseBoth;
};

const VerseTranslation: React.FC<Props> = observer(({ verse }) => {
  const preferredTranslations =
    usePreferences().quranTranslations.preferredTranslations;

  const t = useTranslations("Pages.Islam.Quran.Chapter.Components.VerseContainer.VerseBox");

  const translationShown: TranslationComplete[] = [];

  for (const t of preferredTranslations) {
    const translationFound = verse.translations.find(
      (translation) => translation.translation.id === t.id,
    );

    if (translationFound) translationShown.push(translationFound.translation);
  }

  const isSingleTranslation = preferredTranslations.length === 1;

  return (
    <div className="flex w-full flex-col gap-6">
      {translationShown.map((transl, index) => {
        const translationName = transl.name;
        const authorNamesConcatenated = transl.authors
          .map((author) => author.name)
          .filter((name) => name != translationName)
          .join(", ");

        const translationText =
          verse.translations.find(
            (translation) => translation.translation.id === transl.id,
          )?.text ?? t("VerseBoxTranslation.NoProvidedTranslation");

        return (
          <div
            key={transl.id}
            lang={transl.language.code}
            className={`flex flex-col gap-2 ${!isSingleTranslation && index !== 0 ? "pt-4 border-t border-border/30" : ""}`}
          >
            <header className="flex items-center gap-2 mb-1">
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                {translationName}
              </span>
              <span className="text-[10px] font-medium text-muted-foreground italic">
                {authorNamesConcatenated}
              </span>
            </header>

            <p
              dir="auto"
              className={`text-lg leading-8 text-foreground/90 ${!isSingleTranslation ? "border-l-2 border-emerald-500/25 pl-3" : ""}`}
            >
              {translationText}
            </p>
          </div>
        );
      })}
    </div>
  );
});

export default VerseTranslation;
