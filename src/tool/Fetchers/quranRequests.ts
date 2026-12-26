import "server-only";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { cachedRequest } from "@/tool/Fetchers/cachedRequest";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";
import { compactChapter } from "@/util/Islam/Quran/Chapter/compactChapter";

const TRANSLATIONS_TIMEOUT_MS = 1500;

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

const getTranslations = cachedRequest("quran-translations", () =>
  BackendApi.TranslationController.list(),
);

export async function getTranslationsOrEmpty(): Promise<TTranslationComplete[]> {
  const timeout = new Promise<null>((resolve) =>
    setTimeout(() => resolve(null), TRANSLATIONS_TIMEOUT_MS),
  );
  const response = await Promise.race([getTranslations(), timeout]);
  return response?.ok && Array.isArray(response.data) ? response.data : [];
}
