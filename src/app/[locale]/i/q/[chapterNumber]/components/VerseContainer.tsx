"use client";

import React from "react";
import {observer} from "mobx-react-lite";
import {ChapterWithVerses} from "@/classes/Islam/Quran/Chapter/WithVerses";
import VerseBox from "@/app/[locale]/i/q/[chapterNumber]/components/VerseBox";
import VerseContainerHeader from "@/app/[locale]/i/q/[chapterNumber]/components/VerseContainerHeader";

type Props = {
    chapter: ChapterWithVerses
}


const VerseContainer: React.FC<Props> = observer(({chapter}) => {
    return (
        <section className="flex w-full flex-col gap-6">

            <div
                className="sticky top-[calc(var(--navbar-offset,5rem)+0.5rem)] z-20 w-full rounded-2xl border border-border/60 bg-background/80 p-1.5 shadow-lg shadow-black/[0.03] backdrop-blur-xl supports-backdrop-filter:bg-background/60 sm:px-3 sm:py-1.5">
                <VerseContainerHeader chapter={chapter}/>
            </div>

            <div
                className="animate-in fade-in duration-300 flex flex-col gap-3"
            >
                {chapter.verses.map((verse) => (
                    <VerseBox key={verse.sequence} chapter={chapter} verse={verse}/>
                ))}
            </div>

        </section>
    );
});

export default VerseContainer;
