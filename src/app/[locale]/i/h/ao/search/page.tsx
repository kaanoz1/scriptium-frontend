import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/h/ao/search/client";
import { intInRange, positiveInt, SearchParams } from "@/app/[locale]/i/h/ao/components/params";
import { ensurePage } from "@/app/[locale]/i/h/ao/components/ensurePage";
import { statusView } from "@/util/components/Error/statusView";
import { buildMetadata } from "@/lib/seo";
import { THadithSearchMode } from "@/dto/Islam/Hadith/ArabicOnly";

type Props = { params: Promise<{ locale: string }>; searchParams: SearchParams };

const CATEGORY_COUNT = 18;
const MODES: THadithSearchMode[] = ["Smart", "Exact", "Phrase"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("HadithSearch.Title"),
    description: t("HadithSearch.Description"),
    path: `/${locale}/i/h/ao/search`,
    locale,
    noindex: true,
  });
}

const Page: NextPage<Props> = async ({ searchParams }) => {
  const sp = await searchParams;
  const query = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const mode = MODES.find((m) => m === sp.mode) ?? "Smart";
  const page = positiveInt(sp.page) ?? 1;
  const grade = intInRange(sp.grade, -1, 8);
  const type = intInRange(sp.type, 0, 3);
  const category = intInRange(sp.category, 1, CATEGORY_COUNT);
  const book = positiveInt(sp.book);

  const [results, books] = await Promise.all([
    query.length >= 2
      ? BackendApi.HadithArabicOnlyController.search({ query, mode, page, pageSize: 20, grade, type, category, book })
      : Promise.resolve(null),
    BackendApi.HadithArabicOnlyController.books(),
  ]);
  if (results) {
    const error = statusView(results.status);
    if (error) return error;
    ensurePage(page, results.data);
  }

  return (
    <Client
      query={query}
      mode={mode}
      results={results?.data ?? null}
      categories={books.ok ? books.data.categories : []}
      category={category}
      book={book}
    />
  );
};

export default Page;
