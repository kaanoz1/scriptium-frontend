import "server-only";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { cachedRequest } from "@/tool/Fetchers/cachedRequest";

export const getChapters = cachedRequest("quran-chapters", () =>
  BackendApi.ChapterController.list(),
);

export const getRoots = cachedRequest("quran-roots", () =>
  BackendApi.RootController.listAdvanced(),
);
