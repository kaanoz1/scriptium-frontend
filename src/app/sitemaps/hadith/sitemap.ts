import { MetadataRoute } from "next";
import { connection } from "next/server";
import { SITE_URL } from "@/configuration";
import { DEFAULT_LOCALE } from "@/locale/config";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

const LOCALE = DEFAULT_LOCALE;
const FALLBACK = { meaningGroups: 20_283, pageSize: 45_000 };

type Entry = MetadataRoute.Sitemap[number];
const entry = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
  url: `${SITE_URL}/${LOCALE}/i/h${path}`,
  changeFrequency,
  priority,
});

export async function hadithSitemapIds(): Promise<{ id: string }[]> {
  let counts = FALLBACK;
  try {
    const res = await BackendApi.HadithArabicOnlyController.sitemapSummary();
    if (res.ok) counts = res.data;
  } catch {
  }
  const pages = Math.max(1, Math.ceil(counts.meaningGroups / counts.pageSize));
  return [
    { id: "index" },
    ...Array.from({ length: pages }, (_, i) => ({ id: `g-${i}` })),
  ];
}

export async function generateSitemaps() {
  return hadithSitemapIds();
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  await connection();

  const id = await props.id;
  const api = BackendApi.HadithArabicOnlyController;

  if (id === "index") {
    const [books, topics] = await Promise.all([api.books(), api.topics()]);
    if (!books.ok || !topics.ok) throw new Error("[sitemap] Could not load the hadith index.");
    return [
      entry("", 0.8),
      entry("/ao", 0.9, "weekly"),
      entry("/ao/topic", 0.6),
      ...books.data.categories.flatMap((c) => c.books).map((b) => entry(`/ao/${b.id}`, 0.7)),
      ...topics.data.children.map((t) => entry(`/ao/topic/${t.id}`, 0.4)),
    ];
  }

  const page = /^g-(\d+)$/.exec(id)?.[1];
  if (page === undefined) return [];

  const groups = await api.sitemapGroups(Number(page));
  if (!groups.ok) throw new Error("[sitemap] Could not load the hadith groups.");
  return groups.data.ids.map((g) => entry(`/ao/group/${g}`, 0.5));
}
