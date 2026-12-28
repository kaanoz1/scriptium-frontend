"use client";

import React from "react";
import {observer} from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import {useLocale, useTranslations} from "next-intl";
import {VerseBoth} from "@/classes/Islam/Quran/Verse/Both";
import {ClientUtils} from "@/util/ClientUtils";

import AudioPlayButton
    from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/UtilToolButtons/AudioPlayButton";
import ShareButton from "@/app/[locale]/i/q/[chapterNumber]/components/UtilToolButtons/ShareButton";
import {SITE_URL} from "@/configuration";
import QuranTranslationChangeButton from "@/app/[locale]/i/q/components/QuranTranslationChangeButton";
import QuranConfigurationButton
    from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/UtilToolButtons/QuranConfigurationButton";
import PreviousVerseButton
    from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/UtilToolButtons/PreviousVerseButton";
import NextVerseButton
    from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/UtilToolButtons/NextVerseButton";

type Props = {
    verse: VerseBoth;
}

const UtilToolButtons: React.FC<Props> = observer(({verse}) => {
    const locale = useLocale();
    const t = useTranslations("Terms.Islam.Quran");
    const chapter = verse.chapter;
    const preferredTranslations = usePreferences().quranTranslations.preferredTranslations;
    const variations = usePreferences().quranTextVariations.preferredVariations;

    const getShareText = () => ClientUtils.Islam.Quran.Verse.createVerseShareText(
        chapter,
        verse,
        preferredTranslations,
        locale,
        t("this"),
        variations,
    );

    return (
        <aside
            className="flex w-full items-center justify-between gap-1 px-1 sm:w-auto sm:justify-end">
            <AudioPlayButton/>
            <ShareButton
                getShareText={getShareText}
                arabicLines={variations.map((variation) => verse[variation])}
                shareUrl={`${SITE_URL}/${locale}/i/q/${chapter.sequence}/${verse.sequence}`}
            />

            <div className="mx-1 hidden h-4 w-px bg-border sm:block"/>

            <QuranTranslationChangeButton/>
            <QuranConfigurationButton/>

            <div className="mx-1 hidden h-4 w-px bg-border sm:block"/>

            <PreviousVerseButton verse={verse}/>
            <NextVerseButton verse={verse}/>
        </aside>
    );
});

export default UtilToolButtons;