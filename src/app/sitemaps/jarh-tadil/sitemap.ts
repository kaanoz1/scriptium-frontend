import { MetadataRoute } from "next";
import { connection } from "next/server";
import { SITE_URL } from "@/configuration";
import { DEFAULT_LOCALE } from "@/locale/config";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

type Entry = MetadataRoute.Sitemap[number];
const entry = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
  url: `${SITE_URL}/${DEFAULT_LOCALE}/i/jt${path}`,
  changeFrequency,
  priority,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const scholars = await BackendApi.JarhTadilArabicOnlyController.scholars();
  if (!scholars.ok) throw new Error("[sitemap] Could not load the scholars.");
  return [
    entry("", 0.7),
    entry("/ao", 0.8, "weekly"),
    entry("/ao/narrator", 0.6),
    entry("/ao/scholar", 0.5),
    ...scholars.data.scholars.map((s) => entry(`/ao/scholar/${s.id}`, 0.3)),
  ];
}
