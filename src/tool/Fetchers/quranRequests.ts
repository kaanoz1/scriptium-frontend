import "server-only";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { cachedRequest } from "@/tool/Fetchers/cachedRequest";
import { compactChapter } from "@/util/Islam/Quran/Chapter/compactChapter";

export const getChapters = cachedRequest("quran-chapters", () =>
  BackendApi.ChapterController.list(),
);

export const getChapter = cachedRequest(
  "quran-chapter",
  async (chapterNumber: number) => {
    const response = await BackendApi.ChapterController.get(chapterNumber);
    return { ...response, data: compactChapter(response.data) };
  },
);

export const getRoots = cachedRequest("quran-roots", () =>
  BackendApi.RootController.listAdvanced(),
);
