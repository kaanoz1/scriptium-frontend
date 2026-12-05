"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { VerseComplete } from "@/classes/Islam/Quran/Verse/Complete";
import { QuranViewPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranViewPreferences";
import { languageLabel } from "@/app/[locale]/i/q/logic/groupTranslationsByLanguage";

type Props = {
    verse: VerseComplete;
}

const stripHtml = (html: string): string => {
    return html.replace(/<[^>]*>?/gm, '');
};

const VerseTransliteration: React.FC<Props> = observer(({ verse }) => {
    const locale = useLocale();
    const preferences = QuranViewPreferences.getInstance();
    const t = useTranslations("Pages.Islam.Quran.Chapter.Verse.Components.VerseTransliterations");

    const transliteration = verse.transliterations.find(t => t.language.code === locale) ?? verse.transliterations[0];

    return (
        <AnimatePresence>
            {preferences.shouldTransliterationShown && (
                <motion.footer
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                >
                    <div className="rounded-xl border border-border/40 bg-muted/40 px-4 py-3 text-center">
                        {transliteration ? (
                            <>
                                <p className="text-[13px] leading-relaxed italic text-muted-foreground">
                                    {stripHtml(transliteration.text)}
                                </p>
                                {transliteration.language.code !== locale && (
                                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                                        {t("TransliterationLanguage", {
                                            language: languageLabel(transliteration.language.code, transliteration.language.nameEnglish, locale),
                                        })}
                                    </p>
                                )}
                            </>
                        ) : (
                            <p className="text-[13px] italic text-muted-foreground/50">
                                {t("NoTransliterationAvailable")}
                            </p>
                        )}
                    </div>
                </motion.footer>
            )}
        </AnimatePresence>
    );
});

export default VerseTransliteration;