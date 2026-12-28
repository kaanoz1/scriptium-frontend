import { Metadata, NextPage } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { errorView } from "@/util/components/Error/statusView";
import { chapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";
import Client from "@/app/[locale]/i/q/root/[latin]/client";
import {
  breadcrumbJsonLd,
  buildMetadata,
  crumbs,
  errorMetadata,
  JsonLd,
  listDescription,
} from "@/lib/seo";

type Props = {
  params: Promise<{ latin: string; locale: string }>;
};

const RESERVED_NAME = "list";
const isRootName = (latin: string) =>
  /^[A-Za-z$]{3,5}$/.test(latin) && latin !== RESERVED_NAME;

const getRootData = cache(async (latin: string) =>
  BackendApi.RootController.get(latin),
);

const safeDecode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const rootPath = (locale: string, latin: string) =>
  `/${locale}/i/q/root/${encodeURIComponent(latin)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, latin: rawLatin } = await params;
  const latin = safeDecode(rawLatin);

  const t = await getTranslations({ locale, namespace: "Metadata" });
  if (!isRootName(latin)) return errorMetadata(t("Errors.RootNotFound"));

  const response = await getRootData(latin);
  if (response.status === ResponseCodes.NOT_FOUND)
    return errorMetadata(t("Errors.RootNotFound"));
  if (response.status !== ResponseCodes.OK || !response.data)
    return errorMetadata(t("Errors.Error"));

  const root = response.data;
  const values = {
    text: root.text,
    latin: root.latin,
    count: root.words.length,
  };
  const occurrences = new Set(
    root.words.map(({ verse }) =>
      t("Root.Occurrence", {
        chapter: verse.chapter.sequence,
        name: chapterTitle(verse.chapter, locale).name,
        verse: verse.sequence,
      }),
    ),
  );

  return buildMetadata({
    title: t("Root.Title", values),
    description: listDescription(t("Root.Description", values), [...occurrences], locale),
    path: rootPath(locale, root.latin),
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale, latin: rawLatin } = await params;
  const latin = safeDecode(rawLatin);

  if (!isRootName(latin)) notFound();

  const response = await getRootData(latin);

  switch (response.status) {
    case ResponseCodes.OK:
      return (
        <>
          <JsonLd
            data={breadcrumbJsonLd([
              crumbs.home(locale),
              crumbs.islam(locale),
              crumbs.quran(locale),
              crumbs.roots(locale),
              {
                name: `${response.data.text} (${response.data.latin})`,
                path: rootPath(locale, response.data.latin),
              },
            ])}
          />
          <Client root={response.data} />
        </>
      );
    default:
      return errorView(response.status);
  }
};

export default Page;
