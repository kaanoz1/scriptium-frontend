import "server-only";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { cachedRequest } from "@/tool/Fetchers/cachedRequest";

export const getLibraryOverview = cachedRequest("statistics-overview", () =>
  BackendApi.StatisticsController.overview(),
);

export const getQuranStatistics = cachedRequest("statistics-quran", () =>
  BackendApi.StatisticsController.quran(),
);

export const getHadithStatistics = cachedRequest("statistics-hadith", () =>
  BackendApi.StatisticsController.hadith(),
);

export const getUsageStatistics = cachedRequest("statistics-usage", () =>
  BackendApi.StatisticsController.usage(),
);
