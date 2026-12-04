"use client";

import React from "react";
import HadithListRow from "@/app/[locale]/i/h/ao/components/HadithListRow";
import VerseHadithsHeader from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseHadithsHeader";
import {
  useVerseHadithPreview,
  VERSE_HADITH_PREVIEW_SIZE,
} from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/useVerseHadithPreview";

type Props = {
  chapter: number;
  verse: number;
};

const VerseHadiths: React.FC<Props> = ({ chapter, verse }) => {
  const preview = useVerseHadithPreview(chapter, verse);

  if (!preview || preview.totalCount === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <VerseHadithsHeader
        chapter={chapter}
        verse={verse}
        totalCount={preview.totalCount}
        hasMore={preview.totalCount > VERSE_HADITH_PREVIEW_SIZE}
      />
      <div className="flex flex-col gap-3">
        {preview.items.map((item) => (
          <HadithListRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default VerseHadiths;
