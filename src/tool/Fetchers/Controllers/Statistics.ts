import { apiGet } from "@/tool/Fetchers/Controllers/apiGet";
import {
  THadithStatistics,
  TLibraryOverview,
  TPageUsage,
  TQuranStatistics,
  TUsageStatistics,
} from "@/dto/Statistics";

const BASE = "/api/statistics";

export class StatisticsController {
  private static _instance: StatisticsController | null = null;

  private constructor() {}

  public static getInstance(): StatisticsController {
    if (!StatisticsController._instance)
      StatisticsController._instance = new StatisticsController();
    return StatisticsController._instance;
  }

  private request<T>(path: string) {
    return apiGet<T>(BASE, path, undefined, "StatisticsController");
  }

  public overview() {
    return this.request<TLibraryOverview>("/overview");
  }

  public quran() {
    return this.request<TQuranStatistics>("/quran");
  }

  public hadith() {
    return this.request<THadithStatistics>("/hadith");
  }

  public usage() {
    return this.request<TUsageStatistics>("/usage");
  }

  public chapterUsage(chapter: number) {
    return this.request<TPageUsage>(`/usage/chapter/${chapter}`);
  }

  public verseUsage(chapter: number, verse: number) {
    return this.request<TPageUsage>(`/usage/verse/${chapter}/${verse}`);
  }
}
