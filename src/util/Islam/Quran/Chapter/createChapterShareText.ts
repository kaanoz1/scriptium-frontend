"use client"

import { chapterName } from "@/util/Islam/Quran/Chapter/chapterName";
import {ChapterComplete} from "@/classes/Islam/Quran/Chapter/Complete";

export const createChapterShareText = (chapter: ChapterComplete, locale: string, quranLabel: string) => {

    const chapterNumber = chapter.sequence;

    let result = "";

    result += `${quranLabel}, ${chapterNumber}. ${chapterName(chapter, locale)}\n\n`

    result += `scriptium.net/${locale}/i/q/${chapterNumber}`;

    return result.trim();
}