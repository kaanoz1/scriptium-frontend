import { Metadata, NextPage } from "next";
import { cache } from "react";
import { getTranslations } from "next-intl/server";
import { notFound, permanentRedirect } from "next/navigation";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { errorView } from "@/util/components/Error/statusView";
import { getChapter } from "@/tool/Fetchers/quranRequests";
import { chapterFullName, chapterName, chapterReading } from "@/util/Islam/Quran/Chapter/chapterName";
import { defaultTranslation } from "@/util/Islam/Quran/Translation/defaultTranslation";
import Client from "@/app/[locale]/i/q/[chapterNumber]/client";
import {
  breadcrumbJsonLd,
  buildMetadata,
  crumbs,
  errorMetadata,
  JsonLd,
  longDescription,
} from "@/lib/seo";

type Props = {
  params: Promise<{ chapterNumber: string; locale: string }>;
};

const getChapterData = cache(getChapter);

const parseChapter = (raw: string): number | null => {
  const n = Number.parseInt(raw, 10);
  return Number.isInteger(n) && n >= 1 && n <= 114 ? n : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapterNumber, locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const num = parseChapter(chapterNumber);
  if (num === null) return errorMetadata(t("Errors.ChapterNotFound"));

  const response = await getChapterData(num);
  if (response.status !== ResponseCodes.OK || !response.data)
    return errorMetadata(t("Errors.Error"));

  const chapter = response.data;
  const values = {
    surah: chapterFullName(chapter, locale),
    meaning: chapterName(chapter, locale),
    number: num,
    name: chapter.name,
    count: chapter.verses.length,
  };
  const translationId = defaultTranslation(chapter.translations, locale)?.id;
  const verses = chapter.verses.flatMap(
    (verse) => verse.translations.find((v) => v.translationId === translationId)?.text ?? [],
  );

  return buildMetadata({
    title: t("Chapter.Title", values),
    description: longDescription(t("Chapter.Description", values), verses),
    path: `/${locale}/i/q/${num}`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { chapterNumber, locale } = await params;
  const num = parseChapter(chapterNumber);

  if (num === null) notFound();

  if (chapterNumber !== String(num)) permanentRedirect(`/${locale}/i/q/${num}`);

  const response = await getChapterData(num);

  switch (response.status) {
    case ResponseCodes.OK: {
      const t = await getTranslations({ locale, namespace: "Metadata" });
      const reading = chapterReading(response.data, locale);
      return (
        <>
          <JsonLd
            data={breadcrumbJsonLd([
              crumbs.home(locale),
              crumbs.islam(locale),
              crumbs.quran(locale),
              {
                name: t("Chapter.Crumb", { number: num, reading }),
                path: `/${locale}/i/q/${num}`,
              },
            ])}
          />
          <Client chapter={response.data} />
        </>
      );
    }
    default:
      return errorView(response.status);
  }
};

export default Page;
