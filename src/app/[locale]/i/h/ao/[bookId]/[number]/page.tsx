import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/h/ao/[bookId]/[number]/client";
import { positiveInt } from "@/app/[locale]/i/h/ao/components/params";
import { statusView } from "@/util/components/Error/statusView";
import { breadcrumbJsonLd, buildMetadata, errorMetadata, hadithCrumbs, JsonLd, truncate } from "@/lib/seo";
import { HADITH_GRADES } from "@/util/Islam/Hadith/Codes";

type Props = { params: Promise<{ locale: string; bookId: string; number: string }> };

const getHadith = cache((bookId: number, number: number) =>
  BackendApi.HadithArabicOnlyController.hadith(bookId, number),
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, bookId, number } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const b = positiveInt(bookId);
  const n = positiveInt(number);
  if (!b || !n) return errorMetadata(t("Errors.HadithNotFound"));
  const res = await getHadith(b, n);
  if (!res.ok) return errorMetadata(t(res.status === 404 ? "Errors.HadithNotFound" : "Errors.Error"));
  const h = res.data;
  const matn = h.matnStart !== null && h.matnEnd !== null ? h.text.slice(h.matnStart, h.matnEnd) : h.text;
  const gradeKey = h.grade >= 0 && h.grade <= 7 ? HADITH_GRADES[h.grade]?.key : undefined;
  const grade = gradeKey ? (await getTranslations({ locale, namespace: "Pages.Islam.Hadith.Grades" }))(gradeKey) : undefined;
  return buildMetadata({
    title: grade
      ? t("HadithEntry.TitleWithGrade", { book: h.book.name, number: h.number, grade })
      : t("HadithEntry.Title", { book: h.book.name, number: h.number }),
    description: truncate(matn, 143),
    path: `/${locale}/i/h/ao/${h.book.id}/${h.number}`,
    locale,
    arabicOnly: true,
    type: "article",
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale, bookId, number } = await params;
  const b = positiveInt(bookId);
  const n = positiveInt(number);
  const res = b && n ? await getHadith(b, n) : null;
  const error = statusView(res?.status ?? 404);
  if (error || !res) return error;
  const h = res.data;
  const path = `/${locale}/i/h/ao/${h.book.id}/${h.number}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            ...hadithCrumbs(locale),
            { name: h.book.name, path: `/${locale}/i/h/ao/${h.book.id}` },
            { name: String(h.number), path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Quotation",
            inLanguage: "ar",
            text: h.matnStart !== null && h.matnEnd !== null ? h.text.slice(h.matnStart, h.matnEnd) : h.text,
            isPartOf: { "@type": "Book", name: h.book.name, author: { "@type": "Person", name: h.book.authorName } },
          },
        ]}
      />
      <Client hadith={h} />
    </>
  );
};

export default Page;
