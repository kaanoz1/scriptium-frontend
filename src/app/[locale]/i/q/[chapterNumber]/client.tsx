"use client";

import { useMemo } from "react";
import { NextPage } from "next";
import { ChapterWithVerses } from "@/classes/Islam/Quran/Chapter/WithVerses";
import { CompactChapter, expandChapter } from "@/util/Islam/Quran/Chapter/compactChapter";
import Main from "@/app/[locale]/i/q/[chapterNumber]/main";

type Props = {
  chapter: CompactChapter;
};

const Page: NextPage<Props> = ({ chapter }) => {
  const chapterInstantiated = useMemo(
    () => ChapterWithVerses.fromJson(expandChapter(chapter)),
    [chapter],
  );

  return <Main chapter={chapterInstantiated} />;
};

export default Page;
