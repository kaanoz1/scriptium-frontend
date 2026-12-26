"use client";

import React from "react";
import {VerseBoth} from "@/classes/Islam/Quran/Verse/Both";
import VerseWordTable from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseWordTable";
import VerseTranslationTable from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseTranslationTable";

type Props = {
    verse: VerseBoth;
}

const VerseTable: React.FC<Props> = ({verse}) => {

    return (
        <div
            className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex w-full flex-col-reverse items-start gap-6 xl:flex-row"
        >
            <section className="w-full xl:w-5/12 shrink-0">
                <VerseWordTable words={verse.words}/>
            </section>

            <section className="w-full xl:w-7/12 grow">
                <VerseTranslationTable
                    chapter={verse.chapter.sequence}
                    verse={verse.sequence}
                    translationOfVerse={verse.translations}
                />
            </section>
        </div>
    );
};

export default VerseTable;