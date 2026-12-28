import { Metadata, NextPage } from "next";
import { cache } from "react";
import { getTranslations } from "next-intl/server";
import { notFound, permanentRedirect } from "next/navigation";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { errorView } from "@/util/components/Error/statusView";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { chapterFullName, chapterReading } from "@/util/Islam/Quran/Chapter/chapterName";
import { defaultTranslation } from "@/util/Islam/Quran/Translation/defaultTranslation";
import Client from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/client";
import { VerseCountIndicator } from "@/util/Islam/Quran/Chapter/VerseCountIndicator";
import { TVerseBoth } from "@/dto/Islam/Quran/Verse/Both";
import {
  breadcrumbJsonLd,
  buildMetadata,
  crumbs,
  errorMetadata,
  JsonLd,
  longDescription,
} from "@/lib/seo";

type Props = {
  params: Promise<{
    chapterNumber: string;
    verseNumber: string;
    locale: string;
  }>;
};

const getVerseData = cache(async (chapter: number, verse: number) =>
  BackendApi.VerseController.get(chapter, verse),
);

const parseReference = (
  rawChapter: string,
  rawVerse: string,
): [number, number] | null => {
  const c = Number.parseInt(rawChapter, 10);
  const v = Number.parseInt(rawVerse, 10);
  if (!Number.isInteger(c) || c < 1 || c > 114) return null;
  if (!Number.isInteger(v) || v < 1 || v > VerseCountIndicator[c - 1])
    return null;
  return [c, v];
};

const translationsFor = (verse: TVerseBoth, locale: string) => {
  const available = verse.translations.filter((t) => t.text);
  const local = available.filter((t) => t.translation.language?.code === locale);
  if (local.length > 0) return local;
  const fallback = defaultTranslation(available.map((t) => t.translation), locale);
  return available.filter((t) => t.translation.id === fallback?.id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapterNumber, verseNumber, locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const ref = parseReference(chapterNumber, verseNumber);
  if (!ref) return errorMetadata(t("Errors.VerseNotFound"));

  const [c, v] = ref;
  const response = await getVerseData(c, v);
  if (response.status !== ResponseCodes.OK || !response.data)
    return errorMetadata(t("Errors.Error"));

  const surah = chapterFullName(response.data.chapter, locale);
  const values = { chapter: c, verse: v, surah };
  const translations = translationsFor(response.data, locale).map(({ translation, text }) =>
    t("Verse.Translation", { name: translation.name, text }),
  );

  return buildMetadata({
    title: t("Verse.Title", values),
    description: longDescription(t("Verse.Description", values), translations),
    path: `/${locale}/i/q/${c}/${v}`,
    locale,
    type: "article",
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { chapterNumber, verseNumber, locale } = await params;
  const ref = parseReference(chapterNumber, verseNumber);

  if (!ref) notFound();

  const [c, v] = ref;

  if (chapterNumber !== String(c) || verseNumber !== String(v))
    permanentRedirect(`/${locale}/i/q/${c}/${v}`);

  const response = await getVerseData(c, v);

  switch (response.status) {
    case ResponseCodes.OK: {
      const t = await getTranslations({ locale, namespace: "Metadata" });
      const reading = chapterReading(response.data.chapter, locale);
      return (
        <>
          <JsonLd
            data={breadcrumbJsonLd([
              crumbs.home(locale),
              crumbs.islam(locale),
              crumbs.quran(locale),
              {
                name: t("Chapter.Crumb", { number: c, reading }),
                path: `/${locale}/i/q/${c}`,
              },
              {
                name: t("Crumbs.Verse", { number: v }),
                path: `/${locale}/i/q/${c}/${v}`,
              },
            ])}
          />
          <Client verse={response.data} />
        </>
      );
    }
    default:
      return errorView(response.status);
  }
};

export default Page;
